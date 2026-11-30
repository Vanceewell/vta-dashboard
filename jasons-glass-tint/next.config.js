/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: '*.supabase.co' },
    ],
  },
  // Point AI agents at the plain-text summary of the business (llms.txt).
  async headers() {
    return [
      {
        source: '/',
        headers: [
          { key: 'Link', value: '</llms.txt>; rel="alternate"; type="text/markdown"' },
        ],
      },
      // Photos keep their file names, so let browsers reuse them for a week
      // instead of re-checking every photo on every visit.
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
      // Basic safety headers for every page.
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
  // Old WordPress / pre-2017 URLs that Google still knows. The May 2026
  // rebuild dropped them (they 404'd); permanent redirects pass their
  // ranking to the matching new page.
  async redirects() {
    return [
      // Short link Jason can text customers: jasonsglasstint.com/review opens his
      // Google listing's review box. Temporary redirect so the target can be
      // swapped for the official g.page review link from his Google profile.
      { source: '/review', destination: 'https://www.google.com/search?q=Jason%27s+Glass+Tint+San+Clemente&ludocid=10756109855489898423#lrd=0x0:0x954560ecdd8db7b7,3', permanent: false },
      // 11-30: fixed the spelling (the community is Rancho Mission Viejo).
      { source: '/ranch-mission-viejo-window-tint', destination: '/rancho-mission-viejo-window-tint', permanent: true },
      { source: '/service/residential', destination: '/residential-window-tint', permanent: true },
      { source: '/residential.htm', destination: '/residential-window-tint', permanent: true },
      { source: '/custom-house', destination: '/residential-window-tint', permanent: true },
      { source: '/san-clemente-house', destination: '/residential-window-tint', permanent: true },
      { source: '/newport-house-300w', destination: '/residential-window-tint', permanent: true },
      { source: '/houst-tint', destination: '/residential-window-tint', permanent: true },
      { source: '/water-front-condo', destination: '/residential-window-tint', permanent: true },
      { source: '/window-300w', destination: '/residential-window-tint', permanent: true },
      { source: '/service/commercial', destination: '/commercial-window-tint', permanent: true },
      { source: '/commercial.htm', destination: '/commercial-window-tint', permanent: true },
      { source: '/f-m-bank-laguna-hills', destination: '/commercial-window-tint', permanent: true },
      { source: '/wamu-bank-window-tint-brea', destination: '/commercial-window-tint', permanent: true },
      { source: '/lobby-out', destination: '/commercial-window-tint', permanent: true },
      { source: '/comm-tint-7_300w', destination: '/commercial-window-tint', permanent: true },
      { source: '/grafitti-on-window', destination: '/commercial-window-tint', permanent: true },
      { source: '/category/commercial', destination: '/commercial-window-tint', permanent: true },
      { source: '/service/marine', destination: '/marine-window-tint', permanent: true },
      { source: '/marine', destination: '/marine-window-tint', permanent: true },
      { source: '/marine-2', destination: '/marine-window-tint', permanent: true },
      { source: '/marine-3', destination: '/marine-window-tint', permanent: true },
      { source: '/marine-4', destination: '/marine-window-tint', permanent: true },
      { source: '/marine-5', destination: '/marine-window-tint', permanent: true },
      { source: '/marine.htm', destination: '/marine-window-tint', permanent: true },
      { source: '/category/marine', destination: '/marine-window-tint', permanent: true },
      { source: '/service/automotive', destination: '/automotive-window-tint', permanent: true },
      { source: '/service/automotive-window-tinting', destination: '/automotive-window-tint', permanent: true },
      { source: '/service/r-v-s', destination: '/automotive-window-tint', permanent: true },
      { source: '/auto.htm', destination: '/automotive-window-tint', permanent: true },
      { source: '/bmw-m3', destination: '/automotive-window-tint', permanent: true },
      { source: '/f12-new', destination: '/automotive-window-tint', permanent: true },
      { source: '/burris-racing-3', destination: '/automotive-window-tint', permanent: true },
      { source: '/cadillac-escalade-in-laguna-niguel', destination: '/automotive-window-tint', permanent: true },
      { source: '/lamborghini-in-huntington-harbor', destination: '/automotive-window-tint', permanent: true },
      { source: '/toyota-prius-in-coto-de-caza', destination: '/automotive-window-tint', permanent: true },
      { source: '/motorhome-2-300w', destination: '/automotive-window-tint', permanent: true },
      { source: '/motorhome-2-300w-2', destination: '/automotive-window-tint', permanent: true },
      { source: '/motorhome-4-350w', destination: '/automotive-window-tint', permanent: true },
      { source: '/full-size-render', destination: '/automotive-window-tint', permanent: true },
      { source: '/category/automative', destination: '/automotive-window-tint', permanent: true },
      { source: '/category/rvs', destination: '/automotive-window-tint', permanent: true },
      { source: '/automotive-window-tinting/:path*', destination: '/automotive-window-tint', permanent: true },
      { source: '/service/frost-film', destination: '/frost-film', permanent: true },
      { source: '/after-frost', destination: '/frost-film', permanent: true },
      { source: '/before-frost', destination: '/frost-film', permanent: true },
      { source: '/new-frost-003', destination: '/frost-film', permanent: true },
      { source: '/category/frost', destination: '/frost-film', permanent: true },
      { source: '/service/safety', destination: '/safety-film', permanent: true },
      { source: '/safetyfilm.htm', destination: '/safety-film', permanent: true },
      { source: '/category/safety', destination: '/safety-film', permanent: true },
      { source: '/our-recent-work', destination: '/#gallery', permanent: true },
      { source: '/category/residential', destination: '/#gallery', permanent: true },
      { source: '/about-us', destination: '/#about', permanent: true },
      { source: '/my-family', destination: '/#about', permanent: true },
      { source: '/about.htm', destination: '/#about', permanent: true },
      { source: '/contact-us', destination: '/#contact', permanent: true },
      { source: '/contact.htm', destination: '/#contact', permanent: true },
      { source: '/service', destination: '/', permanent: true },
      { source: '/window-tinting-service', destination: '/', permanent: true },
      { source: '/sample-page', destination: '/', permanent: true },
      { source: '/test', destination: '/', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/category/header-top', destination: '/', permanent: true },
      { source: '/jgt_pages/:path*', destination: '/', permanent: true },
      { source: '/window_tinting_pages/:path*', destination: '/', permanent: true },
      { source: '/author/:path*', destination: '/', permanent: true },
      { source: '/sample-page/:path*', destination: '/', permanent: true },
    ];
  },
  // Uncomment below for static export (GitHub Pages / CDN hosting)
  // output: 'export',
  // trailingSlash: true,
};

module.exports = nextConfig;
