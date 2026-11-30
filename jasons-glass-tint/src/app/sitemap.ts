import type { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.jasonsglasstint.com';

export default function sitemap(): MetadataRoute.Sitemap {
  // Real last-edit date; bump it when page content changes. A date that moves
  // on every build teaches Google to ignore it.
  const updated = new Date('2026-11-30');

  const routes = [
    { path: '/',                               priority: 1.0,  changeFrequency: 'weekly'  as const },
    { path: '/automotive-window-tint',         priority: 0.9,  changeFrequency: 'monthly' as const },
    { path: '/residential-window-tint',        priority: 0.9,  changeFrequency: 'monthly' as const },
    { path: '/commercial-window-tint',         priority: 0.9,  changeFrequency: 'monthly' as const },
    { path: '/marine-window-tint',             priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/frost-film',                     priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/safety-film',                    priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/san-clemente-window-tint',       priority: 0.9,  changeFrequency: 'monthly' as const },
    { path: '/talega-window-tint',             priority: 0.8,  changeFrequency: 'monthly' as const },
    { path: '/dana-point-window-tint',         priority: 0.8,  changeFrequency: 'monthly' as const },
    { path: '/san-juan-capistrano-window-tint',priority: 0.8,  changeFrequency: 'monthly' as const },
    { path: '/ladera-ranch-window-tint',       priority: 0.8,  changeFrequency: 'monthly' as const },
    { path: '/camp-pendleton-window-tint',     priority: 0.8,  changeFrequency: 'monthly' as const },
    { path: '/rancho-mission-viejo-window-tint', priority: 0.8,  changeFrequency: 'monthly' as const },
    { path: '/about',                          priority: 0.6,  changeFrequency: 'yearly'  as const },
    { path: '/contact',                        priority: 0.6,  changeFrequency: 'yearly'  as const },
    { path: '/privacy',                        priority: 0.2,  changeFrequency: 'yearly'  as const },
    { path: '/accessibility',                  priority: 0.2,  changeFrequency: 'yearly'  as const },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url:              `${SITE_URL}${path}`,
    lastModified:     updated,
    changeFrequency,
    priority,
  }));
}
