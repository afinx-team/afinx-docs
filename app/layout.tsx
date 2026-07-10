import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({
  subsets: ['latin'],
});

const SITE_URL = process.env.NEXT_PUBLIC_DOCS_URL || 'https://docs.afinx.co';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Afinx Docs',
    template: '%s · Afinx Docs',
  },
  description:
    'Developer documentation for Afinx — the financial data layer for Africa. Bank accounts, mobile money, statements, and identity in one API.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
