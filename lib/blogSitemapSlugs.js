/**
 * Single source of truth for blog post URLs included in sitemap.xml.
 * Keep in sync with each app/blog/{slug}/page.js route and keys in app/blog/[slug]/page.js staticPosts.
 */
export const BLOG_SEGMENT_SLUGS = [
  'app-dark-mode-colors',
  '60-30-10-color-rule',
  'accessible-dark-mode-color-palette',
  'accessibility-color-contrast-checker',
  'burgundy-hex-code',
  'charcoal-hex-code',
  'dusty-rose-hex-code',
  'discord-dark-mode-colors',
  'instagram-dark-mode-colors',
  'whatsapp-dark-mode-colors',
  'youtube-dark-mode-colors',
  'pink-purple-color-name',
  'yellow-green-hex-code',
  'dark-mode-color-palette',
  'best-neutral-colors-pair-with-brand',
  'color-palette-ideas-for-small-business',
  'ecommerce-color-palettes-product-first-vs-brand-first',
  'forest-green-hex-code',
  'how-to-generate-color-palette-for-brand',
  'olive-green-hex-code',
  'navy-blue-hex-code',
  'sage-green-hex-code',
  'sunset-color-palette',
  'terracotta-hex-code',
  'wcag-accessible-buttons-and-links',
  'what-color-does-blue-and-yellow-make',
  'what-color-does-pink-and-purple-make',
  'ui-framework-button-color-contrast',
  'css-named-colors-contrast',
  'accessible-gray-text-color',
  'what-color-does-red-and-yellow-make',
  'what-color-does-red-and-white-make',
];

/**
 * Posts rendered only via app/blog/[slug]/page.js (see staticPosts keys there).
 * Removed posts (purple-dream, ocean-breeze-hex-code, how-to-check-color-contrast-accessibility,
 * 10-color-trends-for-2025, best-color-palette-tools-for-designers) are redirected in next.config.mjs or return 410 Gone from middleware.js.
 */
export const BLOG_DYNAMIC_SLUGS = [];

export function getBlogPostPathsForSitemap() {
  const segment = BLOG_SEGMENT_SLUGS.map((slug) => `/blog/${slug}`);
  const dynamic = BLOG_DYNAMIC_SLUGS.map((slug) => `/blog/${slug}`);
  return [...segment, ...dynamic];
}
