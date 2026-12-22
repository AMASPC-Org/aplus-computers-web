import type { Metadata } from 'next';
import './globals.css';
import { BUSINESS } from '@/data/business';

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.canonicalUrl),
  title: 'A+ Computer Recycle Olympia | Free Electronics Recycling',
  description:
    'Free local e-waste & electronics recycling in Olympia, WA. Washington State E-Cycle Partner offering expert computer repair and quality refurbished sales.',
  keywords: [
    'Olympia electronics recycling',
    'free computer recycling Olympia',
    'e-waste recycling Olympia WA',
    'Washington State E-Cycle partner',
    'computer repair Olympia',
    'refurbished laptops Olympia',
    'laptop repair Pacific Ave Olympia',
    'electronics drop off Olympia',
    'A+ Computers Olympia',
  ],
  alternates: {
    canonical: BUSINESS.canonicalUrl,
  },
  authors: [{ name: BUSINESS.name, url: BUSINESS.canonicalUrl }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  openGraph: {
    title: 'A+ Computer Recycle Olympia | Recycling, Sales & Repair',
    description:
      'Received our postcard? Drop off your e-waste & electronics with us today! Washington State E-Cycle Partner. 2724 Pacific Ave SE, Olympia, WA.',
    url: BUSINESS.canonicalUrl,
    siteName: BUSINESS.brandName,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/assets/brand/aplus-computer-recycle/aplus-og-1200x630.png',
        width: 1200,
        height: 630,
        alt: 'A+ Computer Recycle Olympia - Free Local E-Recycling',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A+ Computer Recycle Olympia',
    description:
      'Free electronics recycling in Olympia, WA. Drop off computers, laptops, phones, monitors & printers. Easy drop-off: Pull up & unload.',
    images: ['/assets/brand/aplus-computer-recycle/aplus-og-1200x630.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'US-WA',
    'geo.placename': 'Olympia',
    'geo.position': `${BUSINESS.geo.latitude};${BUSINESS.geo.longitude}`,
    ICBM: `${BUSINESS.geo.latitude}, ${BUSINESS.geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ComputerStore'],
    '@id': BUSINESS.canonicalUrl + '/#recycling-center',
    name: BUSINESS.name,
    alternateName: BUSINESS.brandName,
    legalName: BUSINESS.legalName,
    url: BUSINESS.canonicalUrl,
    telephone: BUSINESS.phoneRaw,
    email: BUSINESS.email,
    logo: BUSINESS.canonicalUrl + '/assets/brand/aplus-computer-recycle/aplus-evolution-header.svg',
    image: BUSINESS.canonicalUrl + '/assets/brand/aplus-computer-recycle/aplus-og-1200x630.png',
    description: 'Free electronics recycling, computer repair and refurbished computer sales in Olympia, Washington.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.addressLocality,
      addressRegion: BUSINESS.addressRegion,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    hasMap: BUSINESS.googleMapsDirectionsUrl,
    openingHoursSpecification: BUSINESS.openingHoursSpecification,
    areaServed: ['Olympia, WA', 'Lacey, WA', 'Tumwater, WA', 'Thurston County, WA'],
    makesOffer: [
      {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        itemOffered: {
          '@type': 'Service',
          name: 'Free Electronics Recycling',
          description: BUSINESS.freeDropOffDescription,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Computer Repair' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Refurbished Computer Sales' },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className="bg-slate-50 text-slate-900 min-h-screen overflow-x-hidden flex flex-col font-sans selection:bg-green-100 selection:text-green-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

