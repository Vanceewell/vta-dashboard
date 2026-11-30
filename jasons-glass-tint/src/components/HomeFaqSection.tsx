'use client';
import { trackTextJasonClick, trackPhoneCallClick } from '@/lib/gtag';

// Homepage FAQ. Every answer restates facts already published elsewhere on the
// site (no new claims, no prices). The structured data is built from this same
// list so it always matches what visitors see.
const FAQS: { q: string; a: string; cta?: boolean }[] = [
  {
    q: 'How much does window tint cost?',
    a: "It depends on what you're tinting (the vehicle, or the number and size of windows) and the film you choose, so Jason quotes every job individually. The price he quotes is the price you pay, with no upsells or hidden fees. Text him a photo of your car or windows at (949) 496-8468 and he'll reply personally with a recommendation and a price.",
    cta: true,
  },
  {
    q: 'Does Jason install the tint himself?',
    a: 'Yes. Jason personally installs every single job. He has no employees and uses no subcontractors. The person you talk to on the phone is the person who shows up and does the work.',
  },
  {
    q: 'What kind of window film does Jason use?',
    a: 'Jason installs only professional-grade film from Madico Window Film, backed by the manufacturer warranty. The right film depends on your goals (heat rejection, UV protection, privacy or looks) and Jason will walk you through the options.',
  },
  {
    q: 'How long does a car tint take?',
    a: 'Most standard installs take 2 to 4 hours. Vehicles with complex rear windows, multiple curves or extra panels may take longer. Jason does not rush the process.',
  },
  {
    q: 'How long should I wait to roll down my windows?',
    a: 'Typically a couple of days, so the film has time to fully cure.',
  },
  {
    q: 'Does Jason tint homes, businesses and boats too?',
    a: 'Yes. Besides cars, trucks and SUVs, Jason installs window film on homes, offices and storefronts, boats and RVs, plus frosted privacy film and safety and security film.',
  },
  {
    q: 'What areas does Jason serve?',
    a: "Jason's Glass Tint is based in San Clemente and serves Talega, Dana Point, San Juan Capistrano, Ladera Ranch, Rancho Mission Viejo, the Camp Pendleton area and the rest of South Orange County.",
  },
];

const faqSchema = {
  '@context':  'https://schema.org',
  '@type':     'FAQPage',
  mainEntity:  FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function HomeFaqSection() {
  return (
    <section id="faq" className="py-24 bg-jgt-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-label">FAQ</span>
          <h2 className="font-display text-jgt-text mt-4 text-3xl lg:text-4xl">Frequently Asked Questions</h2>
          <div className="w-8 h-[1px] bg-jgt-gold mx-auto mt-5" />
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => (
            <details key={faq.q} className="glass-light group">
              <summary className="px-6 py-4 font-sans text-sm text-jgt-text font-500 cursor-pointer list-none flex items-center justify-between hover:text-jgt-gold transition-colors">
                {faq.q}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 transition-transform group-open:rotate-180"><polyline points="6 9 12 15 18 9"/></svg>
              </summary>
              <div className="px-6 pb-5">
                <div className="w-full h-[1px] bg-jgt-border/40 mb-4" />
                <p className="font-sans font-light text-jgt-muted text-sm leading-relaxed">{faq.a}</p>
                {faq.cta && (
                  <div className="flex flex-wrap gap-3 mt-5">
                    <a href="sms:9494968468" onClick={() => trackTextJasonClick('home_faq_cost')} className="btn-gold text-xs px-6 py-3">Get a Quote Now</a>
                    <a href="tel:9494968468" onClick={() => trackPhoneCallClick('home_faq_cost')} className="btn-outline text-xs px-6 py-3">Call (949) 496-8468</a>
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
