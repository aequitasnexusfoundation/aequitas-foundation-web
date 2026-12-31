import Link from 'next/link';
import { ArrowRight, EyeOff, FileCheck2, Scale, ShieldCheck } from 'lucide-react';
import { UniversalShield } from '@/components/brand/UniversalShield';
import { BeforeAfterSplit } from '@/components/home/BeforeAfterSplit';
import { SampleReceipt } from '@/components/home/SampleReceipt';

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-700">
              <span className="h-2 w-2 rounded-full bg-teal-600" />
              IRC § 501(c)(6) Non-Stock Standards Organization
            </p>
            <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Impartial Verification Standards for Member-Governed Communities.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              The Aequitas Nexus Foundation provides tamper-evident cryptographic
              verification, Zero-PII secret-ballot privacy, and court-ready
              audit trails for <strong className="font-semibold text-slate-900">Member-Governed Communities (MGCs)</strong>
              —protecting fiduciary boards, members, and statutory due process.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/protocol"
                className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-teal-700"
              >
                Explore the 7 Governance Tracks
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/verifier"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                Public Verifier Gateway
              </Link>
            </div>
          </div>

          <div className="hidden shrink-0 flex-col items-center rounded-2xl border border-slate-200/90 bg-white p-8 shadow-xs lg:flex">
            <UniversalShield size={120} />
            <span className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B48A4E]">
              Universal Shield
            </span>
            <span className="mt-1 text-xs text-slate-500">
              Scales · Sword · Endless Lattice
            </span>
          </div>
        </div>
      </section>

      {/* Concept 1: Before vs After Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
            Procedural Symmetry
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900">
            From Contested Paper Trails to Self-Authenticating Proof
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Compare conventional community record-keeping against neutral,
            Zero-PII cryptographic anchoring across statutory notices, secret
            ballots, and dispute proceedings.
          </p>
        </div>
        <div className="mt-8">
          <BeforeAfterSplit />
        </div>
      </section>

      {/* Concept 2: Interactive Sample Receipt */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B48A4E]">
              Zero-PII Architecture
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900">
              Inspect a Sample Governance Receipt
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Zero homeowner names, unit addresses, account balances, or secret
              ballot selections ever touch the public ledger. Inspect how
              anchored digests preserve privacy while proving integrity.
            </p>
          </div>
          <div className="mt-8">
            <SampleReceipt />
          </div>
        </div>
      </section>

      {/* 3-Pillar Zero-PII Overview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="inline-flex rounded-lg bg-teal-50 p-2.5 text-teal-700">
              <EyeOff className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900">
              Zero-PII Hashing Invariant
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Personal member rosters, assessment ledgers, and individual ballot
              choices remain strictly off-chain. Only salted hashes and UTC
              finality timestamps are published.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="inline-flex rounded-lg bg-amber-50 p-2.5 text-[#B48A4E]">
              <Scale className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900">
              Non-Profit Neutrality
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Organized as a Delaware Non-Stock 501(c)(6) corporation with
              published parity write fees and open certification rules for all
              competing governance software platforms.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="inline-flex rounded-lg bg-slate-100 p-2.5 text-slate-800">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900">
              Evidentiary Admissibility
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Engineered to support self-authentication under{' '}
              <span className="font-mono text-xs">FRE 902(11), 902(13)</span>{' '}
              and{' '}
              <span className="font-mono text-xs">
                Fla. Stat. §§ 90.902(11), 90.803(6)
              </span>
              , backed by independent Custodian of Records Affidavits.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
