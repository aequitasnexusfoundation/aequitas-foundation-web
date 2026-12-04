import type { Metadata } from 'next';
import { Check, X } from 'lucide-react';
import { UniversalShield } from '@/components/brand/UniversalShield';
import { getSiteSettings } from '@/lib/reader';

export const metadata: Metadata = {
  title: 'About Us & Symbolism',
  description:
    'Origin narrative, institutional boundaries, and the Scales-Sword-Lattice symbolism of The Aequitas Nexus Foundation, Inc.',
};

const MATRIX_ROWS = [
  {
    are: 'An impartial Delaware Non-Stock 501(c)(6) standards steward.',
    areNot: 'Not a for-profit SaaS vendor or commercial property manager.',
  },
  {
    are: 'A Zero-PII cryptographic verification layer for Member-Governed Communities.',
    areNot: 'Not a speculative cryptocurrency, token issuer, or Web3 retail scheme.',
  },
  {
    are: 'An independent Custodian of Records supporting court-ready self-authentication.',
    areNot: 'Not a law firm, arbitrator, or substitute for community legal counsel.',
  },
  {
    are: 'Open to all certified governance platforms under published parity fees.',
    areNot: 'Not exclusively tied to Aequitas Nexus, Inc. or any single software suite.',
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
          Institutional Mission
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-slate-900">
          About The Aequitas Nexus Foundation
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Millions of households, workers, and cooperative members rely on
          volunteer boards and internal elections to steward shared assets. The
          Aequitas Nexus Foundation was established so that the integrity of notices,
          ballots, and fiduciary records can be verified independently—without
          forcing communities to sacrifice member privacy or trust a single
          vendor.
        </p>
      </div>

      {/* What We Are / What We Are Not */}
      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-slate-900">
          What We Are &amp; What We Are Not
        </h2>
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="grid border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider sm:grid-cols-2">
            <div className="px-6 py-3.5 text-teal-800">What We Are</div>
            <div className="border-t border-slate-200 px-6 py-3.5 text-slate-600 sm:border-l sm:border-t-0">
              What We Are Not
            </div>
          </div>
          <div className="divide-y divide-slate-200">
            {MATRIX_ROWS.map((row) => (
              <div key={row.are} className="grid sm:grid-cols-2">
                <div className="flex items-start gap-2.5 px-6 py-4 text-sm text-slate-800">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{row.are}</span>
                </div>
                <div className="flex items-start gap-2.5 border-t border-slate-200 px-6 py-4 text-sm text-slate-600 sm:border-l sm:border-t-0">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <span>{row.areNot}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Universal Shield Symbolism */}
      <section className="mt-14 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <UniversalShield size={96} />
          </div>
          <div className="flex-1">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B48A4E]">
              Institutional Emblem
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-slate-900">
              The Universal Shield: Scales, Sword &amp; Endless Lattice
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <h3 className="font-serif text-base font-semibold text-slate-900">
                  The Scales
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Procedural symmetry—giving volunteer directors and voting
                  members equal access to verifiable truth.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-slate-900">
                  The Sword
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Due process—anchored statutory notice windows, quorum rules,
                  and court-admissible evidentiary discipline.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-slate-900">
                  The Endless Lattice
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Unbroken permanence—immutable cryptographic proofs that endure
                  across board transitions and software changes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact Directory */}
      <section className="mt-14">
        <h2 className="font-serif text-2xl font-semibold text-slate-900">
          Contact &amp; Media Directory
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'General Inquiries', email: settings.generalEmail },
            { label: 'Custodian of Records', email: settings.recordsEmail },
            { label: 'Platform Certification', email: settings.certifyEmail },
            { label: 'Media & Press', email: settings.pressEmail },
          ].map((desk) => (
            <div
              key={desk.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {desk.label}
              </p>
              <a
                href={`mailto:${desk.email}`}
                className="mt-2 block break-all font-mono text-xs font-semibold text-teal-700 hover:underline"
              >
                {desk.email}
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
