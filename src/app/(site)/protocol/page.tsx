import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Database, ExternalLink, GitPullRequest, Hash, ShieldCheck } from 'lucide-react';
import { GovernanceTracksTabs } from '@/components/protocol/GovernanceTracksTabs';
import { getGovernanceTracks, getSiteSettings } from '@/lib/reader';

export const metadata: Metadata = {
  title: 'How It Works & 7 Governance Tracks',
  description:
    'Explore the 7 standardized governance tracks and the Zero-PII decoupling architecture maintained by The Aequitas Nexus Foundation.',
};

export default async function ProtocolPage() {
  const [tracks, settings] = await Promise.all([
    getGovernanceTracks(),
    getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
          Protocol Specification
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-slate-900">
          How It Works: 7 Standardized Governance Tracks
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Every statutory act performed by a Member-Governed Community maps to
          one of seven deterministic governance tracks, each with explicit
          notice windows, privacy invariants, and evidentiary outputs.
        </p>
      </div>

      <section className="mt-10" aria-labelledby="tracks-heading">
        <h2 id="tracks-heading" className="sr-only">
          Interactive 7 Governance Tracks Explorer
        </h2>
        <GovernanceTracksTabs tracks={tracks} />
      </section>

      {/* Zero-PII Decoupling Diagram */}
      <section className="mt-16 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B48A4E]">
            Privacy Architecture
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
            Zero-PII Decoupling Flow
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Sensitive member records never leave the community&apos;s authorized
            governance system. The Foundation ledger receives only deterministic
            cryptographic commitments.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Database className="h-4 w-4 text-slate-700" />
              1. Off-Chain Community Record
            </div>
            <p className="mt-2 text-sm text-slate-700">
              Certified software platforms manage member rosters, unit
              eligibility, and secret ballot encryption inside the
              community&apos;s private environment.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
              <Hash className="h-4 w-4 text-teal-600" />
              2. Deterministic Salted Hash
            </div>
            <p className="mt-2 text-sm text-slate-700">
              Notices, minutes, and decoupled ballot Merkle roots are reduced to
              irreversible SHA-256 digests carrying zero personal identifiers.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B48A4E]">
              <ShieldCheck className="h-4 w-4 text-[#B48A4E]" />
              3. Public Ledger Finality
            </div>
            <p className="mt-2 text-sm text-slate-700">
              Digests are permanently anchored with UTC block finality and
              independently inspectable via the standalone public verifier.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/verifier"
            className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
          >
            Go to Public Verifier Gateway
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/legal"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Review Evidentiary Admissibility
          </Link>
          <a
            href={settings.governanceRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:border-teal-600 hover:text-teal-700"
          >
            <GitPullRequest className="h-4 w-4 text-teal-600" />
            Propose a Track RFC
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
