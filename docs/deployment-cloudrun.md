# Google Cloud Run Deployment & Keystatic GitHub Mode

This portal is configured for Google Cloud Run using Next.js `output: 'standalone'` and a multi-stage `Dockerfile`.

## 1. Create the Keystatic GitHub App

Signed into **`aequitasnexusfoundation`** on GitHub, go to **Settings → Developer settings → GitHub Apps → New GitHub App**:

- **GitHub App name:** `aequitas-foundation-cms` (note the resulting URL slug for `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`)
- **Homepage URL:** `https://aequitasnexus.foundation`
- **Callback URL:** `https://aequitasnexus.foundation/api/keystatic/github/oauth/callback`
- **Expire user authorization tokens:** Checked
- **Webhook:** Uncheck *Active* (not required)
- **Repository permissions:**
  - **Contents:** Read and write
  - **Pull requests:** Read and write
  - **Metadata:** Read-only (auto-selected)
- **Where can this GitHub App be installed?** *Only on this account*

After creating the app:
1. Copy the **Client ID** (`KEYSTATIC_GITHUB_CLIENT_ID`).
2. Generate and copy a **Client secret** (`KEYSTATIC_GITHUB_CLIENT_SECRET`).
3. Install the app on `aequitasnexusfoundation/aequitas-foundation-web`.
4. Generate a random 32-byte hex session secret (`KEYSTATIC_SECRET`):
   ```bash
   openssl rand -hex 32
   ```

## 2. Store Secrets in Google Secret Manager

Never pass OAuth secrets as build args or commit them to Git. Store them in Secret Manager:

```bash
printf '%s' "$KEYSTATIC_GITHUB_CLIENT_ID" | gcloud secrets create KEYSTATIC_GITHUB_CLIENT_ID --data-file=-
printf '%s' "$KEYSTATIC_GITHUB_CLIENT_SECRET" | gcloud secrets create KEYSTATIC_GITHUB_CLIENT_SECRET --data-file=-
printf '%s' "$KEYSTATIC_SECRET" | gcloud secrets create KEYSTATIC_SECRET --data-file=-
```

Grant your Cloud Run service account the `roles/secretmanager.secretAccessor` role on these three secrets.

## 3. Build & Deploy to Cloud Run

Because `NEXT_PUBLIC_*` variables are inlined at build time, pass `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` and `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` during image build, and mount the three secrets at runtime:

```bash
gcloud builds submit \
  --tag gcr.io/YOUR_GCP_PROJECT/aequitas-foundation-web \
  --build-arg NEXT_PUBLIC_KEYSTATIC_STORAGE=github \
  --build-arg NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG=aequitas-foundation-cms

gcloud run deploy aequitas-foundation-web \
  --image gcr.io/YOUR_GCP_PROJECT/aequitas-foundation-web \
  --region us-east1 \
  --platform managed \
  --allow-unauthenticated \
  --set-secrets="KEYSTATIC_GITHUB_CLIENT_ID=KEYSTATIC_GITHUB_CLIENT_ID:latest,KEYSTATIC_GITHUB_CLIENT_SECRET=KEYSTATIC_GITHUB_CLIENT_SECRET:latest,KEYSTATIC_SECRET=KEYSTATIC_SECRET:latest"
```

## 4. Connect Continuous Deployment (Recommended)

In **Cloud Run → Set up continuous deployment**, connect the `aequitasnexusfoundation/aequitas-foundation-web` repository (`main` branch, Dockerfile build). Whenever an editor saves changes in `/keystatic`, Keystatic commits to `main` and Cloud Run automatically rebuilds and publishes the updated static pages.
