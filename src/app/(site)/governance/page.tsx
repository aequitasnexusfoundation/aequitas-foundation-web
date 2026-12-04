import type { Metadata } from 'next';
import { Download, ExternalLink, FileText, GitPullRequest, Landmark, MessageSquare, Shield } from 'lucide-react';
import { getGoverningDocuments, getSiteSettings } from '@/lib/reader';

export const metadata: Metadata = {
  title: 'Governance & Neutrality',
  description:
    'Non-stock Delaware 501(c)(6) structure, multi-class board representation, and public governing documents of The Aequitas Nexus Foundation, Inc.',
};

const CATEGORY_LABELS: Record<'charter' | 'policy' | 'relayer', string> = {
  charter: 'Corporate Charter & Bylaws',
  policy: 'Neutrality & Conflict Policies',
  relayer: 'Platform Relayer & API Agreements',
};

export default async function GovernancePage() {
  const [documents, settings] = await Promise.all([
    getGoverningDocuments(),
    getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
          Institutional Structure
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-slate-900">
          Governance &amp; Commercial Neutrality
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The Aequitas Nexus Foundation, Inc. is organized as a Delaware Non-Stock
          Corporation operating as an IRC § 501(c)(6) standards stewardship
          organization. It has no shareholders, distributes no dividends, and is
          structurally prohibited from favoring any commercial software vendor.
        </p>
      </div>

      {/* Multi-class board disclosure */}
      <section className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="inline-flex rounded-lg bg-slate-100 p-2.5 text-slate-900">
            <Landmark className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-serif text-xl font-semibold text-slate-900">
            Non-Stock 501(c)(6) Charter
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Surplus verification write fees are restricted by charter to open
            protocol maintenance, public verifier infrastructure, and evidentiary
            custodian operations.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="inline-flex rounded-lg bg-amber-50 p-2.5 text-[#B48A4E]">
            <Shield className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-serif text-xl font-semibold text-slate-900">
            Multi-Class Board Balance
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Board seats are balanced across MGC fiduciary representatives,
            independent legal/audit scholars, and certified platform relayers—no
            single commercial entity may control a voting majority.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="inline-flex rounded-lg bg-teal-50 p-2.5 text-teal-700">
            <FileText className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-serif text-xl font-semibold text-slate-900">
            Mandatory Recusal &amp; Parity
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Directors affiliated with any commercial platform must recuse from
            certification, fee-schedule, and compliance votes affecting
            competing vendors.
          </p>
        </div>
      </section>

      {/* Governing Documents from Keystatic */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-slate-900">
              Published Governing Documents
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Managed directly in the Foundation CMS and published for public
              inspection.
            </p>
          </div>
        </div>

        <div className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {documents.map((doc) => (
            <div
              key={doc.slug}
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                    {CATEGORY_LABELS[doc.category]}
                  </span>
                  {doc.effectiveDate && (
                    <span className="font-mono text-xs text-slate-500">
                      Effective {doc.effectiveDate}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-serif text-lg font-semibold text-slate-900">
                  {doc.documentTitle}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{doc.description}</p>
              </div>

              <div className="shrink-0">
                {doc.pdfFile ? (
                  <a
                    href={doc.pdfFile}
                    download
                    className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-teal-600 hover:text-teal-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-500">
                    Filing PDF Pending Upload
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Open RFC & Standards Participation */}
      <section className="mt-14 rounded-xl border border-slate-200 bg-slate-900 p-6 text-slate-100 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B48A4E]">
              Open Standards Participation
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-white">
              Public RFCs &amp; Community Standards Forum
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Changes to the 7 Governance Tracks, Zero-PII receipt schemas, and
              platform parity rules are proposed and debated transparently in
              our public governance repository with a minimum 30-day public
              comment window.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={settings.governanceRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
            >
              <GitPullRequest className="h-4 w-4" />
              Browse RFCs
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={`${settings.governanceRepoUrl}/discussions`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-teal-500 hover:text-teal-300"
            >
              <MessageSquare className="h-4 w-4" />
              Join Discussions
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
