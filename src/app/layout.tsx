import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Newsreader } from 'next/font/google';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default:
      'The Aequitas Nexus Foundation | Standards for Member-Governed Communities',
    template: '%s | The Aequitas Nexus Foundation',
  },
  description:
    'Impartial, non-profit 501(c)(6) standards steward providing tamper-evident cryptographic verification, Zero-PII ballot privacy, and court-ready audit trails for Member-Governed Communities (MGCs).',
  metadataBase: new URL('https://aequitasnexus.foundation'),
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white text-slate-900 antialiased selection:bg-teal-100 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}
