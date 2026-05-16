/**
 * Layout: Root
 * Domain: Implementation
 * Skill: sdd-apply
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Metrics - Analytics for Modern Teams | Start Free Trial',
  description: 'Beautiful analytics dashboard for modern teams. Real-time insights, team collaboration, and powerful reporting. Start your free trial today.',
  keywords: ['analytics', 'dashboard', 'saas', 'business intelligence', 'reporting'],
  authors: [{ name: 'Metrics Team' }],
  openGraph: {
    title: 'Metrics - Analytics for Modern Teams',
    description: 'Beautiful analytics dashboard for modern teams.',
    type: 'website',
    url: 'https://metrics.app',
    images: [
      {
        url: 'https://metrics.app/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Metrics Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Metrics - Analytics for Modern Teams',
    description: 'Beautiful analytics dashboard for modern teams.',
    images: ['https://metrics.app/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
