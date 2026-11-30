import type { Metadata } from 'next';
import { Outfit, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

// Fonts are downloaded at build time and served from this site, so the page
// no longer waits on a render-blocking request to Google Fonts.
const outfit = Outfit({ subsets: ['latin'], weight: ['200', '300', '400', '500', '600'], variable: '--font-outfit', display: 'swap' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '500', '600'], style: ['normal', 'italic'], variable: '--font-cormorant', display: 'swap' });

// AI-EDITABLE: site metadata
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.jasonsglasstint.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jason's Glass Tint | Window Tinting San Clemente Since 1989",
    template: "%s | Jason's Glass Tint",
  },
  description:
    "Window tinting in San Clemente since 1989. Jason personally installs every job: car, home, office, boat, RV, frost and safety film. Text a photo for a quote.",
  keywords: [
    'window tint San Clemente',
    'window tinting San Clemente',
    'automotive window tint',
    'residential window tint',
    'commercial window tint Orange County',
    'marine tint San Clemente',
    'Talega window tint',
    'Dana Point window tint',
    'San Juan Capistrano window tint',
    "Jason's Glass Tint",
  ],
  openGraph: {
    type:        'website',
    locale:      'en_US',
    url:          SITE_URL,
    siteName:    "Jason's Glass Tint",
    title:       "Jason's Glass Tint | Trusted Since 1989 — San Clemente, CA",
    description: "Premium window tint installation by Jason himself. Automotive, residential, commercial & marine film for San Clemente and South Orange County.",
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: "Jason's Glass Tint — San Clemente" }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       "Jason's Glass Tint | San Clemente's Premier Window Tinting",
    description: 'Premium tint installed personally by Jason. 40+ years experience. Automotive, residential, commercial & marine.',
    images:      ['/og-image.jpg'],
  },
  robots: {
    index:        true,
    follow:       true,
    googleBot:    { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: SITE_URL },
  // Google Search Console ownership proof for jason@jasonsglasstint.com (added 2026-11-30). Keep it.
  verification: { google: 'FNLxvFOrzQVkhezv3g27jfzVGCLuuCCJamgKRLIMHkc' },
};

const localBusinessSchema = {
  '@context':   'https://schema.org',
  '@type':      'LocalBusiness',
  '@id':        `${SITE_URL}/#business`,
  name:         "Jason's Glass Tint",
  founder:      { '@type': 'Person', name: 'Jason Ewell', jobTitle: 'Owner and installer' },
  logo:         `${SITE_URL}/apple-touch-icon.png`,
  image:        `${SITE_URL}/og-image.jpg`,
  description:  "Premium window tint installation for automotive, residential, commercial, marine, RV, frost, and safety film throughout San Clemente and South Orange County.",
  url:           SITE_URL,
  telephone:    '+19494968468',
  address: {
    '@type':           'PostalAddress',
    addressLocality:   'San Clemente',
    addressRegion:     'CA',
    streetAddress:     '23 Via Conocido',
    postalCode:        '92673',
    addressCountry:    'US',
  },
  geo: {
    '@type':    'GeoCoordinates',
    latitude:   '33.4269',
    longitude:  '-117.6119',
  },
  areaServed: [
    { '@type': 'City', name: 'San Clemente' },
    { '@type': 'City', name: 'Talega' },
    { '@type': 'City', name: 'Dana Point' },
    { '@type': 'City', name: 'San Juan Capistrano' },
    { '@type': 'Place', name: 'Ladera Ranch' },
    { '@type': 'Place', name: 'Rancho Mission Viejo' },
    { '@type': 'Place', name: 'Camp Pendleton' },
    { '@type': 'AdministrativeArea', name: 'South Orange County' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name:    'Window Tinting Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Automotive Window Tinting' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Residential Window Tinting' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Window Tinting' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Marine Window Tinting' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'RV Window Tinting' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Frost Film Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Safety Film Installation' } },
    ],
  },
  // Hours copied from his Google Business Profile on 2026-11-30. Keep the two in sync.
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday',   opens: '08:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '17:00' },
  ],
  foundingDate: '1989',
  sameAs:       ['https://www.google.com/maps?cid=10756109855489898423', 'https://www.yelp.com/biz/jasons-glass-tint-san-clemente', 'https://www.facebook.com/talegatint/'],
  hasMap:       'https://www.google.com/maps?cid=10756109855489898423',
  priceRange:   '$$',
};

const websiteSchema = {
  '@context':  'https://schema.org',
  '@type':     'WebSite',
  '@id':       `${SITE_URL}/#website`,
  url:          SITE_URL,
  name:        "Jason's Glass Tint",
  publisher:   { '@id': `${SITE_URL}/#business` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${cormorant.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0F0F0F" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {/* Google Analytics: G-NCJLPY9NFT = original May 2026 property (owner account unknown);
            G-CRHJR2ZTST = Vance's own GA account, property "Jason's Glass Tint" (added 2026-11-30) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-NCJLPY9NFT"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-NCJLPY9NFT');
              gtag('config', 'G-CRHJR2ZTST');
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
