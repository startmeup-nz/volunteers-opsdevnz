import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { site } from '@/lib/site';

import './globals.css';

export const metadata: Metadata = {
  title: `${site.name} | Join the collective`,
  description: 'Find a welcoming path to contribute to the OpsDev.nz Collective.',
  metadataBase: new URL(site.url),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-NZ">
      <body>{children}</body>
    </html>
  );
}
