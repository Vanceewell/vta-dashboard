import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

const URL = 'https://www.jasonsglasstint.com/about';

export const metadata: Metadata = {
  title:       'About Jason, Owner and Installer',
  description: "Jason started tinting in 1985 at 15 and opened Jason's Glass Tint in San Clemente in 1989. He still installs every job himself. No crews, no subcontractors.",
  alternates:  { canonical: URL },
  openGraph: {
    title: "About Jason | Jason's Glass Tint",
    description: "Jason started tinting in 1985 at 15, opened the shop in San Clemente in 1989, and still installs every job himself.",
    url: URL,
    siteName: "Jason's Glass Tint",
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: "Jason's Glass Tint — San Clemente" }],
  },
};

const schema = {
  '@context':  'https://schema.org',
  '@type':     'AboutPage',
  url:          URL,
  name:        "About Jason's Glass Tint",
  mainEntity:  { '@id': 'https://www.jasonsglasstint.com/#business' },
};

export default function AboutPage() {
  return (
    <LegalPage title="About Jason">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <p>
        Jason started tinting windows in 1985, at 15. He opened Jason&apos;s Glass Tint in San
        Clemente in 1989, and more than 40 years later he still installs every job himself.
      </p>
      <p>
        He keeps the business deliberately small. There are no rotating crews, no counter staff
        and no subcontractors. The person you talk to on the phone is the person who installs
        your film.
      </p>
      <p>
        Over four decades he has tinted more than 100,000 windows across San Clemente and South
        Orange County: cars, trucks, homes, offices, storefronts, boats and RVs. Many customers
        have been coming back since the 1990s, and now their kids bring him their cars.
      </p>

      <h2>How Jason works</h2>
      <ul>
        <li>Personally installed: Jason does every project himself, start to finish.</li>
        <li>Premium film only: professional-grade film from Madico, with the manufacturer warranty.</li>
        <li>Honest pricing: the number he quotes is the number you pay. No upsells, no hidden fees.</li>
        <li>Local and reachable: San Clemente is where he lives and works, and you can text him directly.</li>
      </ul>

      <h2>What he installs</h2>
      <ul>
        <li><Link href="/automotive-window-tint">Car, truck and SUV tint</Link></li>
        <li><Link href="/residential-window-tint">Home window tint</Link></li>
        <li><Link href="/commercial-window-tint">Commercial and storefront tint</Link></li>
        <li><Link href="/marine-window-tint">Boat and marine tint</Link></li>
        <li><Link href="/frost-film">Frosted privacy film</Link></li>
        <li><Link href="/safety-film">Safety and security film</Link></li>
      </ul>

      <h2>Reviews</h2>
      <p>
        Read what customers say on{' '}
        <a href="https://www.google.com/maps?cid=10756109855489898423" target="_blank" rel="noopener noreferrer">Google</a>{' '}
        and{' '}
        <a href="https://www.yelp.com/biz/jasons-glass-tint-san-clemente" target="_blank" rel="noopener noreferrer">Yelp</a>.
      </p>

      <h2>Get a quote</h2>
      <p>
        Text Jason a photo of your car or windows at <a href="sms:9494968468">(949) 496-8468</a>,
        or see all the ways to reach him on the <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
