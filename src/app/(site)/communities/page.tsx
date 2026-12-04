import type { Metadata } from 'next';
import {
  Building2,
  Briefcase,
  Landmark,
  Award,
  Zap,
  HeartHandshake,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Communities We Serve',
  description:
    'Standards anchored in Community Associations (HOAs & Condominiums) and engineered for six verticals of Member-Governed Communities (MGCs).',
};

const EXPANDING_SECTORS = [
  {
    title: 'Labor Unions & Trade Guilds',
    icon: Briefcase,
    description:
      'Secret-ballot officer elections, collective bargaining ratifications, and LMRDA procedural compliance with independently auditable tallies.',
  },
  {
    title: 'Credit Unions & Mutual Insurers',
    icon: Landmark,
    description:
      'Member-owner board elections, charter amendments, and annual meeting quorum records backed by Zero-PII cryptographic receipts.',
  },
  {
    title: 'Professional Licensing & Societies',
    icon: Award,
    description:
      'Standards committee votes, ethics board determinations, and association governance referenda with permanent attribution where required.',
  },
  {
    title: 'Utility & Agricultural Cooperatives',
    icon: Zap,
    description:
      'Rural electric, water, and agricultural co-op director elections, patronage allocations, and bylaw amendments across distributed districts.',
  },
  {
    title: 'Non-Profit Membership Organizations',
    icon: HeartHandshake,
    description:
      'Civic institutions, religious corporations, and 501(c) membership bodies requiring transparent fiduciary minutes and tamper-evident votes.',
  },
];

export default function CommunitiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
          Six Covered Verticals
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-slate-900">
          Member-Governed Communities We Serve
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The Aequitas Nexus Foundation standards are anchored in the high-scrutiny
          statutory requirements of residential Community Associations and
          extend seamlessly across five additional sectors of{' '}
          <strong className="font-semibold text-slate-900">
            Member-Governed Communities (MGCs)
          </strong>
          .
        </p>
      </div>

      {/* Flagship HOA/COA Section */}
      <section className="mt-10 rounded-xl border border-slate-200 bg-slate-900 p-6 text-slate-100 sm:p-8 lg:p-10">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-teal-600/20 p-2.5 text-teal-300 ring-1 ring-teal-500/40">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#B48A4E]">
              Flagship Vertical · Anchored Standard
            </span>
            <h2 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
              Community Associations (HOAs &amp; Condominiums)
            </h2>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Homeowners&apos; Associations (HOAs) and Condominium Associations
          (COAs) operate under strict statutory notice windows, mandatory secret
          ballots, and multi-year official records retention mandates—such as{' '}
          <span className="font-mono text-teal-300">
            Florida Chapters 718 &amp; 720
          </span>
          . Aequitas verification protects volunteer boards and homeowners alike.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            'Proves 60-day first notice and 14-day second notice delivery deadlines.',
            'Preserves statutory secret-ballot anonymity with Zero-PII receipts.',
            'Seals Structural Integrity Reserve Study (SIRS) & budget ratifications.',
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-200"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Expanding MGC Sectors */}
      <section className="mt-14">
        <h2 className="font-serif text-2xl font-semibold text-slate-900">
          Five Expanding MGC Sectors
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXPANDING_SECTORS.map((sector) => {
            const Icon = sector.icon;
            return (
              <div
                key={sector.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="inline-flex rounded-lg bg-slate-100 p-2.5 text-slate-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900">
                  {sector.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {sector.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
