import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

const URL = 'https://www.jasonsglasstint.com/contact';

export const metadata: Metadata = {
  title:       'Contact Jason for a Window Tint Quote',
  description: "Text or call Jason at (949) 496-8468 for a window tint quote. Jason's Glass Tint, 23 Via Conocido, San Clemente, CA 92673. Serving South Orange County.",
  alternates:  { canonical: URL },
  openGraph: {
    title: "Contact Jason | Jason's Glass Tint",
    description: "Text or call Jason at (949) 496-8468 for a window tint quote in San Clemente and South Orange County.",
    url: URL,
    siteName: "Jason's Glass Tint",
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: "Jason's Glass Tint — San Clemente" }],
  },
};

const schema = {
  '@context':  'https://schema.org',
  '@type':     'ContactPage',
  url:          URL,
  name:        "Contact Jason's Glass Tint",
  mainEntity:  { '@id': 'https://www.jasonsglasstint.com/#business' },
};

export default function ContactPage() {
  return (
    <LegalPage title="Contact Jason">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <p>
        The fastest way to a quote is to text Jason a photo of your car or windows. He replies
        personally with a recommendation and a price.
      </p>

      <h2>Text or call</h2>
      <ul>
        <li>Text: <a href="sms:9494968468">(949) 496-8468</a></li>
        <li>Call: <a href="tel:9494968468">(949) 496-8468</a></li>
      </ul>

      <h2>Hours</h2>
      <ul>
        <li>Monday to Thursday: 8 AM to 7 PM</li>
        <li>Friday: 8 AM to 6 PM</li>
        <li>Saturday: 8 AM to 5 PM</li>
        <li>Sunday: closed</li>
      </ul>

      <h2>Location</h2>
      <p>
        Jason&apos;s Glass Tint<br />
        23 Via Conocido<br />
        San Clemente, CA 92673<br />
        <a href="https://www.google.com/maps?cid=10756109855489898423" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </p>

      <h2>Areas served</h2>
      <ul>
        <li><Link href="/san-clemente-window-tint">San Clemente</Link></li>
        <li><Link href="/talega-window-tint">Talega</Link></li>
        <li><Link href="/dana-point-window-tint">Dana Point</Link></li>
        <li><Link href="/san-juan-capistrano-window-tint">San Juan Capistrano</Link></li>
        <li><Link href="/ladera-ranch-window-tint">Ladera Ranch</Link></li>
        <li><Link href="/rancho-mission-viejo-window-tint">Rancho Mission Viejo</Link></li>
        <li><Link href="/camp-pendleton-window-tint">Camp Pendleton</Link></li>
      </ul>

      <h2>Reviews and social</h2>
      <ul>
        <li><a href="https://www.google.com/maps?cid=10756109855489898423" target="_blank" rel="noopener noreferrer">Google reviews</a></li>
        <li><a href="https://www.yelp.com/biz/jasons-glass-tint-san-clemente" target="_blank" rel="noopener noreferrer">Yelp</a></li>
        <li><a href="https://www.facebook.com/talegatint/" target="_blank" rel="noopener noreferrer">Facebook</a></li>
      </ul>
    </LegalPage>
  );
}
