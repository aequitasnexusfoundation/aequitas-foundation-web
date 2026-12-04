'use client';

import { useState } from 'react';
import { Check, Copy, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReceiptSample {
  id: string;
  label: string;
  track: string;
  blockNumber: string;
  timestampUtc: string;
  communityDigest: string;
  artifactHash: string;
  privacyMode: string;
  excludedPii: string[];
}

const SAMPLES: ReceiptSample[] = [
  {
    id: 'election',
    label: 'Track #3 · Secret Ballot',
    track: 'Track #3 — Secret Ballot Member Elections',
    blockNumber: '#4,812,904',
    timestampUtc: '2026-10-14T22:00:00Z',
    communityDigest: '0x7c4a91e8b204d1f3...9e2b61a4',
    artifactHash: 'sha256:9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    privacyMode: 'Zero-PII Decoupled Merkle Commit',
    excludedPii: [
      'Homeowner full name & mailing address',
      'Unit / parcel number & delinquency status',
      'Individual candidate selections',
    ],
  },
  {
    id: 'notice',
    label: 'Track #1 · 60-Day Notice',
    track: 'Track #1 — Statutory Notice & Meeting Registry',
    blockNumber: '#4,709,112',
    timestampUtc: '2026-08-15T14:30:00Z',
    communityDigest: '0x3b1d84f0c921a7e2...4d8a19c0',
    artifactHash: 'sha256:4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce',
    privacyMode: 'Public Notice Hash Anchor',
    excludedPii: [
      'Recipient email addresses & postal roster',
      'Owner opt-in electronic notice forms',
      'Internal management company account IDs',
    ],
  },
  {
    id: 'reserve',
    label: 'Track #5 · Reserve Vote',
    track: 'Track #5 — Financial & Reserve Ratifications',
    blockNumber: '#4,845,330',
    timestampUtc: '2026-11-02T23:15:00Z',
    communityDigest: '0x9a2f10d6e7b3c418...1f5e88b7',
    artifactHash: 'sha256:6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b',
    privacyMode: 'Zero-PII Quorum & Tally Seal',
    excludedPii: [
      'Individual unit assessment balances',
      'Homeowner banking or payment metadata',
      'Individual yes/no ballot choices',
    ],
  },
];

export function SampleReceipt() {
  const [selectedId, setSelectedId] = useState<string>(SAMPLES[0].id);
  const [copied, setCopied] = useState(false);

  const sample = SAMPLES.find((item) => item.id === selectedId) ?? SAMPLES[0];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(sample.artifactHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts; fail silently.
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-slate-100 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-teal-400" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-300">
            Interactive Sample Governance Receipt
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SAMPLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={cn(
                'rounded px-2.5 py-1 font-mono text-[11px] transition-colors',
                selectedId === item.id
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">
                Governance Track
              </p>
              <p className="mt-0.5 text-sm font-medium text-white">{sample.track}</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-950 px-2.5 py-1 font-mono text-[11px] text-teal-300 ring-1 ring-teal-700/60">
              <Lock className="h-3 w-3" />
              Finalized {sample.blockNumber}
            </span>
          </div>

          <dl className="grid gap-3 text-xs sm:grid-cols-2">
            <div className="rounded-lg bg-slate-800/70 p-3">
              <dt className="text-slate-400">UTC Finality Timestamp</dt>
              <dd className="mt-1 font-mono text-slate-100">{sample.timestampUtc}</dd>
            </div>
            <div className="rounded-lg bg-slate-800/70 p-3">
              <dt className="text-slate-400">Salted Community Digest</dt>
              <dd className="mt-1 truncate font-mono text-slate-100">
                {sample.communityDigest}
              </dd>
            </div>
          </dl>

          <div className="rounded-lg bg-slate-800/70 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-400">
                Anchored Cryptographic Hash ({sample.privacyMode})
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded bg-slate-700 px-2 py-1 font-mono text-[11px] text-slate-200 hover:bg-slate-600"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-teal-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy Hash
                  </>
                )}
              </button>
            </div>
            <p className="mt-1.5 break-all font-mono text-xs text-teal-300">
              {sample.artifactHash}
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4 lg:col-span-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B48A4E]">
            <EyeOff className="h-4 w-4" />
            Strictly Excluded (Zero-PII)
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            The following data remains exclusively inside the community&apos;s
            authorized governance records and never enters the public ledger:
          </p>
          <ul className="mt-3 space-y-2 text-xs text-slate-300">
            {sample.excludedPii.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B48A4E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
