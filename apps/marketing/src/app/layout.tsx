import type { Metadata } from 'next';
import { SiteFooter } from '@/components/site-footer';
import { CANONICAL_HOST } from '@/lib/site';
import { googleSans } from './fonts';
import './globals.css';

const description =
  'Field force software for pharmaceutical companies. ₹29,999 once. Then ₹3,999 a month.';

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_HOST),
  title: { default: 'RxOrbit', template: '%s · RxOrbit' },
  description,
  applicationName: 'RxOrbit',
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'RxOrbit',
    title: 'RxOrbit',
    description,
    url: '/',
    images: [{ url: '/ring.png', width: 1920, height: 1080, alt: 'RxOrbit' }],
  },
  twitter: { card: 'summary_large_image', images: ['/ring.png'] },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'RxOrbit', url: CANONICAL_HOST },
    { '@type': 'WebSite', name: 'RxOrbit', url: CANONICAL_HOST },
    {
      '@type': 'SoftwareApplication',
      name: 'RxOrbit',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: CANONICAL_HOST,
      description: 'Field force software for pharmaceutical companies.',
      offers: [
        {
          '@type': 'Offer',
          name: 'Field force, once',
          price: '29999',
          priceCurrency: 'INR',
          description: '₹29,999 once.',
          url: `${CANONICAL_HOST}/pricing/`,
        },
        {
          '@type': 'Offer',
          name: 'Field force, a month',
          price: '3999',
          priceCurrency: 'INR',
          description: 'Then ₹3,999 a month.',
          url: `${CANONICAL_HOST}/pricing/`,
        },
        {
          '@type': 'Offer',
          name: 'HRMS',
          price: '1499',
          priceCurrency: 'INR',
          description: '₹1,499 a month, only with Field force.',
          url: `${CANONICAL_HOST}/hrms/`,
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={googleSans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <a className="skip" href="#content">
          Skip to content
        </a>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
