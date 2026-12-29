import type { Metadata } from 'next';
import { Barlow_Condensed, JetBrains_Mono, Inter } from 'next/font/google';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sourabh Jingar — Full-Stack Software Engineer & Project Lead',
  description:
    'Building multi-tenant SaaS platforms, real-time WebSocket systems, and high-craft Laravel + React/Next.js applications from architecture to production.',
  openGraph: {
    title: 'Sourabh Jingar — Full-Stack Software Engineer & Project Lead',
    description:
      'Building multi-tenant SaaS platforms, real-time WebSocket systems, and high-craft Laravel + React/Next.js applications from architecture to production.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sourabh Jingar — Full-Stack Software Engineer & Project Lead',
    description:
      'Building multi-tenant SaaS platforms, real-time WebSocket systems, and high-craft Laravel + React/Next.js applications from architecture to production.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${jetbrainsMono.variable} ${inter.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-cream text-ink font-body antialiased selection:bg-lime selection:text-ink"
      >
        {children}
      </body>
    </html>
  );
}
