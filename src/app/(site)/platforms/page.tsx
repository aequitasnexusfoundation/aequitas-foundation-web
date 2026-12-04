import type { Metadata } from 'next';
import { CheckCircle2, Code2, Scale } from 'lucide-react';
import { getFeeSchedule, getSiteSettings } from '@/lib/reader';

export const metadata: Metadata = {
  title: 'For Platforms & Developers',
  description:
    'Non-discriminatory API certification rules, onboarding checklist, and published Parity Write-Fee schedule for governance software providers.',
};

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Zero-PII Schema Review',
    detail:
      'Confirm client-side hashing and salt separation so zero member names, addresses, or ballot selections ever enter relayer payloads.',
  },
  {
    step: '02',
    title: 'Standard Relayer Agreement',
    detail:
      'Execute the uniform, non-discriminatory Relayer & Parity API Agreement under identical SLA and write-fee terms.',
  },
  {
    step: '03',
    title: 'Sandbox Track Verification',
    detail:
      'Validate Track #1–#7 payload schemas and receipt verification against the public verifier test environment.',
  },
  {
    step: '04',
    title: 'Production Certification',
    detail:
      'Receive signed relayer credentials and public listing in the Foundation registry of certified MGC software platforms.',
  },
];

export default async function PlatformsPage() {
  const [fees, settings] = await Promise.all([
    getFeeSchedule(),
    getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
          Open Certification &amp; Parity
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-slate-900">
          For Platforms &amp; Developers
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Any commercial, open-source, or in-house governance software serving
          Member-Governed Communities may certify as an Aequitas relayer. All
          certified platforms pay the exact same published parity write fees
          under identical technical SLAs.
        </p>
      </div>

      {/* Parity Rules Banner */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
            <Scale className="h-4 w-4 text-[#B48A4E]" />
            Non-Discriminatory Access Mandate
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            No platform—including founding contributors or Aequitas Nexus, Inc.—
            receives preferential pricing, priority block inclusion, or
            exclusive track access. Write fees are uniform across all certified
            relayers.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
            <Code2 className="h-4 w-4 text-teal-600" />
            Certification Desk
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            To request the OpenAPI specification, sandbox relayer keys, or the
            Standard Relayer Agreement, contact the certification desk at{' '}
            <a
              href={`mailto:${settings.certifyEmail}`}
              className="font-mono text-xs font-semibold text-teal-700 underline underline-offset-2"
            >
              {settings.certifyEmail}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Published Parity Write-Fee Schedule */}
      <section className="mt-14">
        <h2 className="font-serif text-2xl font-semibold text-slate-900">
          Published Parity Write-Fee Schedule
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uniform cost-recovery schedule applied equally to all certified
          governance platforms.
        </p>

        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th scope="col" className="px-5 py-3.5">
                  Transaction Type
                </th>
                <th scope="col" className="px-5 py-3.5">
                  Core Purpose &amp; Covered Tracks
                </th>
                <th scope="col" className="px-5 py-3.5 text-right">
                  Base Cost (USD)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {fees.map((fee) => (
                <tr key={fee.slug} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {fee.transactionType}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {fee.purposeAndTracks}
                  </td>
                  <td className="px-5 py-4 text-right font-mono font-semibold text-teal-700">
                    {fee.baseCostUsd}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Onboarding Checklist */}
      <section className="mt-14">
        <h2 className="font-serif text-2xl font-semibold text-slate-900">
          Platform Onboarding Checklist
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ONBOARDING_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#B48A4E]">
                  STEP {item.step}
                </span>
                <CheckCircle2 className="h-4 w-4 text-teal-600" />
              </div>
              <h3 className="mt-3 font-serif text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
