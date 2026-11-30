'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import Navigation from './Navigation';
import Footer from './Footer';
import FloatingCTA from './FloatingCTA';
import { fetchSiteImages, type SiteImageSlot } from '@/lib/siteImages';
import { SITE_IMAGE_URLS } from '@/lib/siteImageSnapshot';
import { trackTextJasonClick, trackPhoneCallClick } from '@/lib/gtag';
import { REVIEWS } from './ReviewsSection';

export interface FAQ     { q: string; a: string; cta?: boolean; }
export interface LPProps {
  hero: {
    label:    string;
    headline: string;
    sub:      string;
    img:      string;       // default/fallback
    slot?:    SiteImageSlot; // Supabase override slot
  };
  intro:    string;
  sections: { heading: string; body: string }[];
  benefits: string[];
  benefitsHeading?: string;
  faqs:     FAQ[];
  relatedLinks: { label: string; href: string }[];
}

// The price question, worded for the page it sits on. Same honest answer
// everywhere: no dollar figures, Jason quotes each job himself.
const QUOTE_TAIL = "The price he quotes is the price you pay, with no upsells or hidden fees. Text him a photo at (949) 496-8468 and he'll reply personally with a recommendation and a price.";
const COST_FAQS: Record<string, { q: string; a: string }> = {
  '/automotive-window-tint':  { q: 'How much does car window tinting cost?',          a: `It depends on the vehicle, how many windows you want done and the film you choose, so Jason quotes every car individually. ${QUOTE_TAIL}` },
  '/residential-window-tint': { q: 'How much does home window tinting cost?',         a: `It depends on how many windows you have, their size and the film you choose, so Jason quotes every home individually. ${QUOTE_TAIL}` },
  '/commercial-window-tint':  { q: 'How much does commercial window tinting cost?',   a: `It depends on how much glass the building has and the film you choose, so Jason quotes every commercial job individually. ${QUOTE_TAIL}` },
  '/marine-window-tint':      { q: 'How much does boat window tinting cost?',         a: `It depends on the boat, the number and shape of its windows and the film you choose, so Jason quotes every boat individually. ${QUOTE_TAIL}` },
  '/frost-film':              { q: 'How much does frosted privacy film cost?',        a: `It depends on how much glass you want covered and the film or pattern you choose, so Jason quotes every job individually. ${QUOTE_TAIL}` },
  '/safety-film':             { q: 'How much does safety and security film cost?',    a: `It depends on how much glass you want protected and the film you choose, so Jason quotes every job individually. ${QUOTE_TAIL}` },
};
function costFaqFor(pathname: string): FAQ {
  const specific = COST_FAQS[pathname];
  if (specific) return { ...specific, cta: true };
  return {
    q: 'How much does window tint cost?',
    a: `It depends on what you're tinting (the vehicle, or the number and size of windows) and the film you choose, so Jason quotes every job individually. ${QUOTE_TAIL}`,
    cta: true,
  };
}

export default function LandingPageTemplate({ hero, intro, sections, benefits, benefitsHeading, faqs, relatedLinks }: LPProps) {
  const [heroImgUrl, setHeroImgUrl] = useState((hero.slot && SITE_IMAGE_URLS[hero.slot]) || hero.img);

  useEffect(() => {
    if (!hero.slot) return;
    fetchSiteImages().then(({ urls }) => {
      if (urls[hero.slot!]) setHeroImgUrl(urls[hero.slot!]!);
    }).catch(() => {});
  }, [hero.slot]);

  // Two real customer reviews per page; the pair varies by page so the pages
  // don't all repeat the same two.
  const start = hero.headline.length % REVIEWS.length;
  const pageReviews = [REVIEWS[start], REVIEWS[(start + 3) % REVIEWS.length]];

  // Breadcrumb data (Home > this page) for search engines.
  const pathname = usePathname();
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type':    'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.jasonsglasstint.com/' },
      { '@type': 'ListItem', position: 2, name: hero.headline, item: `https://www.jasonsglasstint.com${pathname}` },
    ],
  };

  // Every page leads with the price question (the most-searched one), worded
  // for that page so 13 pages don't repeat one identical question. No dollar
  // figures: Jason quotes each job, so the answer sends people to a quote.
  const hasCostFaq = faqs.some(f => /cost|how much|price/i.test(f.q));
  const allFaqs: FAQ[] = hasCostFaq ? faqs : [costFaqFor(pathname), ...faqs];

  // FAQ structured data built from the same list shown on the page, so the
  // markup always matches the visible questions (Google requires that).
  const faqSchema = allFaqs.length ? {
    '@context':  'https://schema.org',
    '@type':     'FAQPage',
    mainEntity:  allFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null;

  return (
    <>
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navigation />
      <main>

      {/* ── HERO ──── */}
      <section className="relative min-h-[70vh] flex items-end pb-20 lg:pb-28 overflow-hidden bg-jgt-black">
        {/* Real <img> (not a CSS background) so Google Images can index the photo. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroImgUrl} alt={`${hero.headline}, Jason's Glass Tint`} fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
          <div className="hero-enter" style={{ animationDuration: '0.8s', ['--hero-y' as string]: '28px' }}>
            <span className="section-label">{hero.label}</span>
            <h1 className="font-display text-jgt-text mt-4 mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              {hero.headline}
            </h1>
            <p className="font-sans font-light text-jgt-muted max-w-2xl text-[0.95rem] leading-relaxed mb-8">
              {hero.sub}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="sms:9494968468" onClick={() => trackTextJasonClick('landing_hero')} className="btn-gold text-xs px-8 py-4">Text Jason Now</a>
              <a href="tel:9494968468" onClick={() => trackPhoneCallClick('landing_hero')} className="btn-outline text-xs px-8 py-4">Call (949) 496-8468</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTRO ─── */}
      <section className="py-16 bg-jgt-surface">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display italic text-jgt-text text-xl lg:text-2xl leading-relaxed text-center"
          >
            {intro}
          </motion.p>
        </div>
      </section>

      {/* ── MAIN CONTENT ─── */}
      <section className="py-24 bg-jgt-bg">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Content column */}
            <div className="lg:col-span-2 space-y-12">
              {sections.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <h2 className="font-display text-jgt-text text-2xl lg:text-3xl mb-4">{s.heading}</h2>
                  <div className="w-8 h-[1px] bg-jgt-gold mb-5" />
                  <p className="font-sans font-light text-jgt-muted text-sm leading-relaxed">{s.body}</p>
                </motion.div>
              ))}

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-light p-8"
              >
                <h3 className="font-display text-jgt-text text-2xl mb-6">{benefitsHeading ?? "Why Choose Jason's?"}</h3>
                <ul className="space-y-3">
                  {benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C5A056" strokeWidth="2.5" className="mt-0.5 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                      <span className="font-sans text-jgt-muted text-sm">{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact card */}
              <div className="glass p-6">
                <h3 className="font-display text-jgt-text text-xl mb-4">Text Jason Directly</h3>
                <p className="font-sans text-jgt-muted text-xs leading-relaxed mb-5">
                  Text Jason directly for the fastest response. He'll reply personally with a recommendation and price.
                </p>
                <a href="sms:9494968468" onClick={() => trackTextJasonClick('landing_sidebar')} className="btn-gold w-full justify-center text-xs py-3 mb-3">Text Jason</a>
                <a href="tel:9494968468" onClick={() => trackPhoneCallClick('landing_sidebar')} className="btn-outline w-full justify-center text-xs py-3">Call (949) 496-8468</a>
                <div className="mt-4 pt-4 border-t border-jgt-border/30">
                  <p className="font-sans text-jgt-muted text-xs text-center">San Clemente, California</p>
                </div>
              </div>

              {/* Customer reviews */}
              <div className="glass-light p-6">
                <h4 className="font-sans text-xs tracking-[0.16em] uppercase text-jgt-gold mb-4">What Customers Say</h4>
                <div className="space-y-5">
                  {pageReviews.map((r) => (
                    <figure key={r.name}>
                      <div className="text-jgt-gold text-xs tracking-widest mb-2" aria-label="5 out of 5 stars">★★★★★</div>
                      <blockquote className="font-sans font-light text-jgt-muted text-xs leading-relaxed">“{r.text.length > 240 ? r.text.slice(0, r.text.lastIndexOf(' ', 240)) + '…' : r.text}”</blockquote>
                      <figcaption className="font-sans text-jgt-text text-xs mt-2">{r.name}, {r.location}</figcaption>
                    </figure>
                  ))}
                </div>
                <a href="https://www.google.com/maps?cid=10756109855489898423" target="_blank" rel="noopener noreferrer" className="block font-sans text-xs text-jgt-gold hover:underline mt-5">Read more reviews on Google</a>
              </div>

              {/* Related pages */}
              <div className="glass-light p-6">
                <h4 className="font-sans text-xs tracking-[0.16em] uppercase text-jgt-gold mb-4">Related Services</h4>
                <ul className="space-y-2">
                  {relatedLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="flex items-center justify-between font-sans text-xs text-jgt-muted hover:text-jgt-gold transition-colors cursor-pointer py-1">
                        {l.label}
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──── */}
      <section className="py-24 bg-jgt-surface">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-label">FAQ</span>
            <h2 className="font-display text-jgt-text mt-4 text-3xl lg:text-4xl">Frequently Asked Questions</h2>
            <div className="w-8 h-[1px] bg-jgt-gold mx-auto mt-5" />
          </motion.div>

          <div className="space-y-4">
            {allFaqs.map((faq, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-light group"
              >
                <summary className="px-6 py-4 font-sans text-sm text-jgt-text font-500 cursor-pointer list-none flex items-center justify-between hover:text-jgt-gold transition-colors">
                  {faq.q}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 transition-transform group-open:rotate-180"><polyline points="6 9 12 15 18 9"/></svg>
                </summary>
                <div className="px-6 pb-5">
                  <div className="w-full h-[1px] bg-jgt-border/40 mb-4" />
                  <p className="font-sans font-light text-jgt-muted text-sm leading-relaxed">{faq.a}</p>
                  {faq.cta && (
                    <div className="flex flex-wrap gap-3 mt-5">
                      <a href="sms:9494968468" onClick={() => trackTextJasonClick('faq_cost')} className="btn-gold text-xs px-6 py-3">Get a Quote Now</a>
                      <a href="tel:9494968468" onClick={() => trackPhoneCallClick('faq_cost')} className="btn-outline text-xs px-6 py-3">Call (949) 496-8468</a>
                    </div>
                  )}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 bg-jgt-black text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display text-jgt-text mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Ready to Get Started?
          </h2>
          <p className="font-sans text-jgt-muted text-sm mb-8">
            Text Jason directly — no forms, no call centers, just a real response from the person doing your install.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="sms:9494968468" onClick={() => trackTextJasonClick('landing_footer_cta')} className="btn-gold text-xs px-10 py-4">Text Jason Now</a>
            <Link href="/" className="btn-outline text-xs px-10 py-4">← Back to Home</Link>
          </div>
        </div>
      </section>

      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
