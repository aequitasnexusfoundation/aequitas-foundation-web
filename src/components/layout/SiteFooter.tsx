import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { UniversalShield } from '@/components/brand/UniversalShield';

interface SiteFooterProps {
  settings: {
    foundationName: string;
    verifierUrl: string;
    governanceRepoUrl: string;
    mailingAddress: string;
    generalEmail: string;
    recordsEmail: string;
    certifyEmail: string;
    pressEmail: string;
  };
}

export function SiteFooter({ settings }: SiteFooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <UniversalShield size={36} />
              <div>
                <p className="font-serif text-base font-semibold text-white">
                  {settings.foundationName}
                </p>
                <p className="text-xs text-slate-400">
                  Delaware Non-Stock Corporation · IRC § 501(c)(6)
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Impartial standards steward providing tamper-evident cryptographic
              verification, Zero-PII ballot privacy, and court-ready audit trails
              for Member-Governed Communities (MGCs).
            </p>
            <address className="whitespace-pre-line text-xs not-italic leading-relaxed text-slate-400">
              {settings.mailingAddress}
            </address>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#B48A4E]">
              Institutional Portal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/protocol" className="hover:text-white">
                  How It Works &amp; 7 Tracks
                </Link>
              </li>
              <li>
                <Link href="/communities" className="hover:text-white">
                  Communities We Serve
                </Link>
              </li>
              <li>
                <Link href="/governance" className="hover:text-white">
                  Governance &amp; Neutrality
                </Link>
              </li>
              <li>
                <Link href="/platforms" className="hover:text-white">
                  For Platforms &amp; Developers
                </Link>
              </li>
              <li>
                <Link href="/legal" className="hover:text-white">
                  Legal &amp; Evidentiary Verification
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us &amp; Symbolism
                </Link>
              </li>
              <li>
                <a
                  href={settings.governanceRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Public RFCs &amp; Standards
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#B48A4E]">
              Contact &amp; Records Desks
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <span className="block text-xs text-slate-500">General Inquiries</span>
                <a
                  href={`mailto:${settings.generalEmail}`}
                  className="font-mono text-xs text-slate-200 hover:text-teal-400"
                >
                  {settings.generalEmail}
                </a>
              </li>
              <li>
                <span className="block text-xs text-slate-500">Custodian of Records</span>
                <a
                  href={`mailto:${settings.recordsEmail}`}
                  className="font-mono text-xs text-slate-200 hover:text-teal-400"
                >
                  {settings.recordsEmail}
                </a>
              </li>
              <li>
                <span className="block text-xs text-slate-500">Platform Certification</span>
                <a
                  href={`mailto:${settings.certifyEmail}`}
                  className="font-mono text-xs text-slate-200 hover:text-teal-400"
                >
                  {settings.certifyEmail}
                </a>
              </li>
              <li>
                <span className="block text-xs text-slate-500">Media &amp; Press</span>
                <a
                  href={`mailto:${settings.pressEmail}`}
                  className="font-mono text-xs text-slate-200 hover:text-teal-400"
                >
                  {settings.pressEmail}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#B48A4E]">
              Independent Verification
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Inspect anchored Zero-PII governance hashes directly on the
              standalone public chain explorer.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="/verifier"
                className="inline-flex items-center justify-center rounded-md border border-slate-700 px-3.5 py-2 text-sm font-medium text-white hover:border-teal-500 hover:text-teal-300"
              >
                Verifier Orientation
              </Link>
              <a
                href={settings.verifierUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-teal-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-teal-500"
              >
                Launch Public Verifier
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="font-semibold text-slate-200">
              Strict Institutional Separation:
            </strong>{' '}
            {settings.foundationName} is an independent non-stock 501(c)(6)
            standards organization. This portal (
            <span className="font-mono">aequitasnexus.foundation</span>) is
            operationally decoupled from the standalone public chain explorer (
            <span className="font-mono">explorer.aequitasnexus.foundation</span>)
            and from commercial governance software providers, including Aequitas
            Nexus, Inc.
          </p>
          <p className="mt-3 text-slate-500">
            © {new Date().getFullYear()} {settings.foundationName} All rights
            reserved. Zero-PII public ledger standard.
          </p>
        </div>
      </div>
    </footer>
  );
}
