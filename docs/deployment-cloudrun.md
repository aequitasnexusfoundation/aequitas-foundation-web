# Google Cloud Run Deployment & Keystatic GitHub Mode (`anf-web-516720`)

This portal deploys to Google Cloud Run in project **`anf-web-516720`** (`us-east1`) using Next.js `output: 'standalone'`, a multi-stage `Dockerfile`, Artifact Registry, and Google Secret Manager.

## 1. Create an Isolated `gcloud` Configuration

Keep Foundation GCP credentials strictly separated from other accounts:

```bash
gcloud config configurations create anf-web
gcloud config set account bgleadall@aequitasnexus.foundation
gcloud config set project anf-web-516720
gcloud config set run/region us-east1
gcloud auth login
```

Enable required APIs and create the Artifact Registry repo (one-time):

```bash
gcloud services enable \
  run.googleapis.com \
  cloudbuild.googleapis.com \
  artifactregistry.googleapis.com \
  secretmanager.googleapis.com

gcloud artifacts repositories create web \
  --repository-format=docker \
  --location=us-east1 \
  --description="Aequitas Nexus Foundation web portal images"
```

## 2. Create the Keystatic GitHub App

Signed into **`aequitasnexusfoundation`** on GitHub, go to **Settings → Developer settings → GitHub Apps → New GitHub App**:

- **GitHub App name:** `aequitas-foundation-cms` (note the resulting URL slug for `_KEYSTATIC_APP_SLUG`)
- **Homepage URL:** `https://aequitasnexus.foundation`
- **Callback URL:** `https://aequitasnexus.foundation/api/keystatic/github/oauth/callback`
- **Expire user authorization tokens:** Checked
- **Webhook:** Uncheck *Active*
- **Repository permissions:**
  - **Contents:** Read and write
  - **Pull requests:** Read and write
  - **Metadata:** Read-only (auto-selected)
- **Where can this GitHub App be installed?** *Only on this account*

After creating the app:
1. Copy **Client ID** (`KEYSTATIC_GITHUB_CLIENT_ID`).
2. Generate and copy a **Client secret** (`KEYSTATIC_GITHUB_CLIENT_SECRET`).
3. Install the app on `aequitasnexusfoundation/aequitas-foundation-web`.
4. Generate a 32-byte hex session secret (`KEYSTATIC_SECRET`):
   ```bash
   openssl rand -hex 32
   ```

## 3. Store Secrets in Google Secret Manager

```bash
printf '%s' "$KEYSTATIC_GITHUB_CLIENT_ID" | gcloud secrets create KEYSTATIC_GITHUB_CLIENT_ID --data-file=Iv23lipZiKQ5MJPOG58F 
printf '%s' "$KEYSTATIC_GITHUB_CLIENT_SECRET" | gcloud secrets create KEYSTATIC_GITHUB_CLIENT_SECRET --data-file=df30fb7d4873f6c8216521ff5ce9fd2831873151
printf '%s' "$KEYSTATIC_SECRET" | gcloud secrets create KEYSTATIC_SECRET --data-file=9a2cda6e75112ac119849072865321cd30dc9e17c360db902c28dedf3c709463
```

Grant the Cloud Run runtime service account `roles/secretmanager.secretAccessor` on those secrets (and if using Cloud Build, grant the Cloud Build service account `roles/run.admin` and `roles/iam.serviceAccountUser`).

## 4. Build & Deploy

### Manual Deploy via `cloudbuild.yaml`
```bash
gcloud builds submit --config=cloudbuild.yaml --substitutions=COMMIT_SHA=manual-1
```

### Continuous Deployment (Recommended)
In **Cloud Build → Triggers → Create Trigger** inside `anf-web`:
- Connect `aequitasnexusfoundation/aequitas-foundation-web` (`^main$` branch)
- Configuration: **Cloud Build configuration file (`cloudbuild.yaml`)**

Every Keystatic CMS save commits to `main`, automatically triggering a fresh standalone build and Cloud Run rollout.
