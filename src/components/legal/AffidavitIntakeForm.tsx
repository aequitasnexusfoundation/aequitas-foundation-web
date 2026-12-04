'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail } from 'lucide-react';

interface AffidavitIntakeFormProps {
  recordsEmail: string;
}

const PROCEEDING_TYPES = [
  'DBPR / Regulatory Arbitration',
  'State Civil Litigation (Fla. Stat. § 90.902(11))',
  'Federal Proceeding (FRE 902(11) / 902(13))',
  'Internal Recall or Election Audit',
] as const;

const HASH_PATTERN = /^(0x|sha256:)?[a-fA-F0-9]{16,128}$/;

export function AffidavitIntakeForm({ recordsEmail }: AffidavitIntakeFormProps) {
  const [requesterRole, setRequesterRole] = useState('Association Legal Counsel');
  const [organizationName, setOrganizationName] = useState('');
  const [proceedingType, setProceedingType] = useState<string>(PROCEEDING_TYPES[0]);
  const [receiptHash, setReceiptHash] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedBody, setPreparedBody] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedOrg = organizationName.trim();
    const trimmedHash = receiptHash.trim();

    if (trimmedOrg.length < 2 || trimmedOrg.length > 120) {
      setError('Enter a valid Member-Governed Community or law firm name (2–120 characters).');
      return;
    }

    if (!HASH_PATTERN.test(trimmedHash)) {
      setError(
        'Enter a valid hexadecimal receipt hash (e.g., sha256:9f86d0... or 0x7c4a91...). Do not include member PII.',
      );
      return;
    }

    const summary = [
      'CUSTODIAN OF RECORDS AFFIDAVIT REQUEST',
      '--------------------------------------',
      `Requester Role: ${requesterRole}`,
      `Community / Counsel: ${trimmedOrg}`,
      `Evidentiary Context: ${proceedingType}`,
      `Anchored Receipt Hash: ${trimmedHash}`,
      notes.trim() ? `Procedural Notes: ${notes.trim().slice(0, 500)}` : '',
      '',
      'Zero-PII Confirmation: This request contains no homeowner names, unit addresses, account balances, or secret ballot selections.',
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedBody(summary);
  }

  async function handleCopy() {
    if (!preparedBody) return;
    try {
      await navigator.clipboard.writeText(preparedBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable; user can still select text directly.
    }
  }

  const mailtoHref = preparedBody
    ? `mailto:${encodeURIComponent(recordsEmail)}?subject=${encodeURIComponent(
        `Custodian of Records Affidavit Request — ${organizationName.trim().slice(0, 60)}`,
      )}&body=${encodeURIComponent(preparedBody)}`
    : '#';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <h3 className="font-serif text-xl font-semibold text-slate-900">
        Custodian of Records Affidavit Intake
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Prepare a Zero-PII verification request for the Foundation&apos;s
        Custodian of Records Desk. Do not enter homeowner names, unit numbers,
        or confidential ballot selections.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="requester-role"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Requester Capacity
            </label>
            <select
              id="requester-role"
              value={requesterRole}
              onChange={(e) => setRequesterRole(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
            >
              <option>Association Legal Counsel</option>
              <option>Member / Claimant Counsel</option>
              <option>Board Secretary / Officer</option>
              <option>Arbitrator / Neutral Auditor</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="proceeding-type"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Evidentiary Standard
            </label>
            <select
              id="proceeding-type"
              value={proceedingType}
              onChange={(e) => setProceedingType(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
            >
              {PROCEEDING_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="org-name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Member-Governed Community or Law Firm Name
          </label>
          <input
            id="org-name"
            type="text"
            required
            maxLength={120}
            value={organizationName}
            onChange={(e) => setOrganizationName(e.target.value)}
            placeholder="e.g., Harborview Condominium Association, Inc."
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
          />
        </div>

        <div>
          <label
            htmlFor="receipt-hash"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Anchored Receipt or Transaction Hash
          </label>
          <input
            id="receipt-hash"
            type="text"
            required
            maxLength={140}
            value={receiptHash}
            onChange={(e) => setReceiptHash(e.target.value)}
            placeholder="sha256:9f86d081884c7d659a2feaa0c55ad015..."
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
          />
        </div>

        <div>
          <label
            htmlFor="procedural-notes"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Procedural Context (Optional, Zero-PII Only)
          </label>
          <textarea
            id="procedural-notes"
            rows={3}
            maxLength={500}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Case docket number, filing deadline, or specific governance track reference..."
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-md border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-900"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700"
        >
          Prepare Zero-PII Affidavit Request
        </button>
      </form>

      {preparedBody && (
        <div className="mt-6 rounded-lg border border-teal-200 bg-teal-50/50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-teal-900">
            <CheckCircle2 className="h-4 w-4 text-teal-600" />
            Request Packet Ready for Dispatch
          </div>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-md border border-slate-200 bg-white p-3 font-mono text-xs text-slate-800">
            {preparedBody}
          </pre>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-md bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
            >
              <Mail className="h-3.5 w-3.5" />
              Open in Email Client ({recordsEmail})
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? 'Copied Packet' : 'Copy Packet Text'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
