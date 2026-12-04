'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileWarning, Scale } from 'lucide-react';
import { cn } from '@/lib/utils';

type ScenarioKey = 'notice' | 'election' | 'audit';

interface Scenario {
  label: string;
  beforeTitle: string;
  beforePoints: string[];
  afterTitle: string;
  afterPoints: string[];
  citation: string;
}

const SCENARIOS: Record<ScenarioKey, Scenario> = {
  notice: {
    label: 'Statutory Notice Windows',
    beforeTitle: 'Disputed Mailing Logs & Mutable PDFs',
    beforePoints: [
      'Notice timeliness relies on screenshots, email exports, or contested affidavits.',
      'No cryptographic proof that the exact agenda text was frozen before the 14-day or 60-day window.',
      'Challenged notices frequently trigger costly election invalidations or DBPR arbitration.',
    ],
    afterTitle: 'Immutable Track #1 Timestamp Anchor',
    afterPoints: [
      'SHA-256 hash of the notice package and distribution manifest is anchored prior to statutory deadline.',
      'Any member or arbitrator can verify exact text integrity without seeing member addresses.',
      'Establishes an indisputable chronological baseline under Fla. Stat. §§ 718/720.',
    ],
    citation: 'Track #1 · Statutory Notice & Meeting Registry',
  },
  election: {
    label: 'Secret Ballot Integrity',
    beforeTitle: 'Opaque Vendor Tallies or Paper Envelope Disputes',
    beforePoints: [
      'Members must trust a single commercial vendor database or manual inner-envelope counts.',
      'Recounts risk exposing voter identity or cannot prove excluded ballots were never altered.',
      'Zero independent mechanism for a member to verify their vote was included in the final tally.',
    ],
    afterTitle: 'Zero-PII Decoupled Secret Ballot Proof',
    afterPoints: [
      'Eligibility verification is cryptographically decoupled from ballot selection.',
      'Zero homeowner names, unit numbers, or vote choices ever touch the public ledger.',
      'Each member receives a verifiable receipt anchored in the election Merkle root.',
    ],
    citation: 'Track #3 · Secret Ballot Member Elections',
  },
  audit: {
    label: 'Court & Arbitration Readiness',
    beforeTitle: 'Expensive Forensic Discovery & Hearsay Objections',
    beforePoints: [
      'Boards spend tens of thousands in legal fees authenticating internal spreadsheets and emails.',
      'Opposing counsel challenges record integrity due to mutable database audit logs.',
      'Volunteer directors face protracted personal and fiduciary stress during recalls or disputes.',
    ],
    afterTitle: 'Self-Authenticating Evidentiary Bundle',
    afterPoints: [
      'Deterministic hash proofs align with FRE 902(11)/(13) and Fla. Stat. §§ 90.902(11), 90.803(6).',
      'Independent Custodian of Records Affidavit available directly from the Foundation.',
      'Neutral third-party verification lowers litigation friction for both boards and members.',
    ],
    citation: 'Track #7 · Dispute, Recall & Evidentiary Audit',
  },
};

export function BeforeAfterSplit() {
  const [active, setActive] = useState<ScenarioKey>('notice');
  const scenario = SCENARIOS[active];

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
          <Scale className="h-4 w-4 text-[#B48A4E]" />
          Evidentiary Comparison
        </div>
        <div
          role="tablist"
          aria-label="Compare governance evidence scenarios"
          className="flex flex-wrap gap-1.5"
        >
          {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active === key}
              onClick={() => setActive(key)}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                active === key
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100',
              )}
            >
              {SCENARIOS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid divide-y divide-slate-200 md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Before */}
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800">
            <FileWarning className="h-4 w-4 text-amber-600" />
            Before · Conventional Records
          </div>
          <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">
            {scenario.beforeTitle}
          </h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            {scenario.beforePoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600/80" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* After */}
        <div className="bg-slate-50/60 p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
            <CheckCircle2 className="h-4 w-4 text-teal-600" />
            After · Aequitas Standard
          </div>
          <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">
            {scenario.afterTitle}
          </h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
            {scenario.afterPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-slate-200 pt-3 font-mono text-xs text-slate-500">
            {scenario.citation}
          </p>
        </div>
      </div>
    </div>
  );
}
