'use client';

import { useState } from 'react';
import { Clock, FileCheck2, Lock, Shield, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface GovernanceTrackItem {
  slug: string;
  trackNumber: number | null;
  trackName: string;
  summary: string;
  noticeRequirement: string;
  ballotPrivacyMode: 'secret' | 'attributed' | 'notice';
  statutoryExample: string;
}

const PRIVACY_LABELS: Record<
  GovernanceTrackItem['ballotPrivacyMode'],
  { label: string; badgeClass: string }
> = {
  secret: {
    label: 'Secret Ballot (Zero-PII Decoupled)',
    badgeClass: 'bg-teal-50 text-teal-800 ring-teal-200',
  },
  attributed: {
    label: 'Attributed Fiduciary Vote',
    badgeClass: 'bg-amber-50 text-amber-900 ring-amber-200',
  },
  notice: {
    label: 'Public Notice / Registry Anchor',
    badgeClass: 'bg-slate-100 text-slate-800 ring-slate-200',
  },
};

export function GovernanceTracksTabs({
  tracks,
}: {
  tracks: GovernanceTrackItem[];
}) {
  const [activeSlug, setActiveSlug] = useState(tracks[0]?.slug ?? '');
  const activeTrack =
    tracks.find((track) => track.slug === activeSlug) ?? tracks[0];

  if (!activeTrack) {
    return null;
  }

  const privacy = PRIVACY_LABELS[activeTrack.ballotPrivacyMode];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="7 Governance Tracks"
        className="flex flex-col gap-2 lg:col-span-5"
      >
        {tracks.map((track) => {
          const isSelected = track.slug === activeTrack.slug;
          return (
            <button
              key={track.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveSlug(track.slug)}
              className={cn(
                'flex items-start gap-3 rounded-lg border px-4 py-3 text-left transition-colors',
                isSelected
                  ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50',
              )}
            >
              <span
                className={cn(
                  'mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-xs font-semibold',
                  isSelected
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-700',
                )}
              >
                {track.trackNumber}
              </span>
              <span className="text-sm font-medium leading-snug">
                {track.trackName}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7 lg:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
            Track #{activeTrack.trackNumber}
          </span>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1',
              privacy.badgeClass,
            )}
          >
            <Lock className="h-3.5 w-3.5" />
            {privacy.label}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-semibold text-slate-900">
          {activeTrack.trackName}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {activeTrack.summary}
        </p>

        <dl className="mt-6 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Clock className="h-4 w-4 text-[#B48A4E]" />
              Default Notice Window
            </dt>
            <dd className="mt-1.5 font-mono text-sm font-medium text-slate-900">
              {activeTrack.noticeRequirement}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Shield className="h-4 w-4 text-teal-600" />
              Zero-PII Guarantee
            </dt>
            <dd className="mt-1.5 text-sm text-slate-700">
              Only salted hashes and UTC finality proofs touch the public ledger.
            </dd>
          </div>
        </dl>

        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <FileCheck2 className="h-4 w-4 text-slate-700" />
            Statutory &amp; MGC Use Case
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {activeTrack.statutoryExample}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
          <Users className="h-4 w-4 text-slate-400" />
          Applicable across HOAs, condominiums, unions, credit unions, and
          cooperatives.
        </div>
      </div>
    </div>
  );
}
