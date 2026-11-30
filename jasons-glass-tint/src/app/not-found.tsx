import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title:  'Page Not Found',
  robots: { index: false, follow: true },
};

// Friendly "page not found" screen: points people to the real pages and to Jason.
export default function NotFound() {
  return (
    <LegalPage title="Page not found">
      <p>
        That page doesn&apos;t exist anymore, or the link was mistyped. Here&apos;s where to go instead.
      </p>
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/automotive-window-tint">Car window tinting</Link></li>
        <li><Link href="/residential-window-tint">Home window tinting</Link></li>
        <li><Link href="/commercial-window-tint">Commercial window tinting</Link></li>
        <li><Link href="/marine-window-tint">Boat and marine tinting</Link></li>
        <li><Link href="/contact">Contact Jason</Link></li>
      </ul>
      <p>
        Or just text Jason at <a href="sms:9494968468">(949) 496-8468</a> and he&apos;ll help you directly.
      </p>
    </LegalPage>
  );
}
