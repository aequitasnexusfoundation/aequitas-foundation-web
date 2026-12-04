'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { UniversalShield } from '@/components/brand/UniversalShield';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/protocol', label: 'How It Works' },
  { href: '/communities', label: 'Communities' },
  { href: '/governance', label: 'Governance' },
  { href: '/platforms', label: 'Platforms' },
  { href: '/legal', label: 'Legal & Evidence' },
  { href: '/about', label: 'About' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          <UniversalShield size={38} />
          <div className="leading-tight">
            <span className="block font-serif text-lg font-semibold tracking-tight text-slate-900">
              The Aequitas Nexus Foundation
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
              IRC § 501(c)(6) Standards Steward
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/verifier"
            className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-teal-700"
          >
            <ShieldCheck className="h-4 w-4 text-teal-400" />
            Public Verifier
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'rounded-md px-3 py-2.5 text-sm font-medium',
                    active
                      ? 'bg-slate-100 text-slate-900'
                      : 'text-slate-700 hover:bg-slate-50',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/verifier"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white"
            >
              <ShieldCheck className="h-4 w-4 text-teal-400" />
              Public Verifier Gateway
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
