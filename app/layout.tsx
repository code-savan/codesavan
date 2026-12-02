import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Caveat } from 'next/font/google';
import './globals.css';
import { site } from '@/components/site/data';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bricolage',
  axes: ['opsz', 'wdth'],
});

// Handwriting, only for the small notes in the margins.
const caveat = Caveat({
  subsets: ['latin'],
  display: 'swap',
  weight: '600',
  variable: '--font-hand',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Codesavan, full stack engineer for web, mobile and Mac',
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: site.url,
    siteName: 'Codesavan',
    title: 'Codesavan, full stack engineer',
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Codesavan, full stack engineer',
    description: site.description,
    creator: '@SavanCode51522',
  },
};

export const viewport: Viewport = {
  themeColor: '#eef0f3',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: site.name,
      alternateName: site.handle,
      jobTitle: 'Full Stack Engineer',
      url: site.url,
      email: `mailto:${site.email}`,
      telephone: site.phone,
      sameAs: [site.github, site.linkedin, site.x],
      knowsAbout: ['Next.js', 'React', 'TypeScript', 'Node.js', 'React Native', 'Swift', 'macOS', 'PostgreSQL'],
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: 'Codesavan',
      author: { '@id': `${site.url}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        {/* Reveal animations hide content only when JS is running to show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
