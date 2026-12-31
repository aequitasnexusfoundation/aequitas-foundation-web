import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, FileSearch, Hash, ShieldCheck } from 'lucide-react';
import { getSiteSettings } from '@/lib/reader';

export const metadata: Metadata = {
  title: 'Public Verifier Gateway',
  description:
    'Three-step orientation and direct handoff to the standalone Aequitas Nexus Foundation public verification explorer.',
};

const STEPS = [
  {
    number: '01',
    icon: Hash,
    title: 'Locate Your Receipt Hash',
    description:
      'Retrieve the SHA-256 hash or transaction ID from your community notice footer, secret-ballot receipt, or board minutes certificate.',
  },
  {
    number: '02',
    icon: FileSearch,
    title: 'Query the Standalone Verifier',
    description:
      'Open the decoupled public chain explorer and paste your digest. No account login, wallet, or personal identifying information is required.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Confirm Finality & Track Metadata',
    description:
      'Verify the immutable UTC block timestamp, governance track number, and salted community digest—or request a Custodian Affidavit if needed for court.',
  },
];

export default async function VerifierGatewayPage() {
  const settings = await getSiteSettings();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
          Independent Verification Handoff
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-slate-900">
          Public Verifier Gateway
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          To maintain strict operational separation between editorial content
          and live cryptographic inspection, the public chain explorer runs as a
          standalone application at{' '}
          <span className="font-mono text-sm font-medium text-slate-900">
            explorer.aequitasnexus.foundation
          </span>
          .
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#B48A4E]">
                  STEP {step.number}
                </span>
                <Icon className="h-5 w-5 text-teal-600" />
              </div>
              <h2 className="mt-4 font-serif text-xl font-semibold text-slate-900">
                {step.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-xl border border-slate-200 bg-slate-900 p-6 text-slate-100 sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-semibold text-white">
              Ready to Inspect a Governance Record?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              You will be directed to the standalone Substrate/ink! public
              verifier. Zero cookies or member identifiers are passed during
              handoff.
            </p>
          </div>
          <a
            href={settings.verifierUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
          >
            Open Public Verifier
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-600">
        Need a signed self-authentication affidavit for arbitration or court
        filings?{' '}
        <Link
          href="/legal"
          className="font-medium text-teal-700 underline underline-offset-2 hover:text-teal-800"
        >
          Proceed to Legal &amp; Evidentiary Verification
        </Link>
        .
      </p>
    </div>
  );
}
