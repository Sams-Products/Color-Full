import BlogClient from './BlogClient'
import { buildPageMetadata } from '../../lib/buildPageMetadata'
import { getBlogArticleDatePublished } from '../../lib/getBlogArticleSchema'

export const metadata = buildPageMetadata({
  path: '/blog',
  title: 'Color Design Blog',
  description:
    'Articles on color trends, WCAG accessibility, palette ideas, hex codes, and practical guides for web, UI, and brand design — from Theme & Color.',
  keywords: [
    'color blog',
    'design trends',
    'color palettes',
    'WCAG',
    'hex codes',
    'UI color',
    'Theme & Color',
  ],
})

// Card image: color palette (array of hex) per post — matches Theme & Color brand
const CARD_PALETTES = {
  'accessible-gray-text-color': ['#767676', '#949494', '#595959', '#f3f4f6', '#121212'],
  'css-named-colors-contrast': ['#ff0000', '#808080', '#ffa500', '#008000', '#0000ff'],
  'ui-framework-button-color-contrast': ['#0d6efd', '#2563eb', '#1976d2', '#ffc107', '#16a34a'],
  '60-30-10-color-rule': ['#f5f5f5', '#1e3a8a', '#ffd700', '#b2ac88', '#0066ff'],
  'color-palette-ideas-for-small-business': ['#1e3a8a', '#ffffff', '#d4af37', '#059669', '#6b7280'],
  'sunset-vibes': ['#f97316', '#ef4444', '#ec4899', '#8b5cf6'],
  'forest-green': ['#228b22', '#166534', '#15803d', '#86efac', '#dcfce7'],
  'forest-green-color-palette': ['#228b22', '#e2725b', '#fff8f0', '#b2ac88', '#065f46'],
  'forest-green-hex-code': ['#228b22', '#065f46', '#047857', '#10b981', '#34d399'],
  'forest-green-rgb': ['#228b22', '#3cb371', '#355e3b', '#006400', '#1a4d1a'],
  'mauve-color': ['#e0b0ff', '#dda0dd', '#374151', '#fff8f0', '#9966cc'],
  'olive-green-hex-code': ['#808000', '#556b2f', '#e2725b', '#000080', '#fff8f0'],
  'dusty-rose-hex-code': ['#dcae96', '#b2ac88', '#fff8f0', '#e2725b', '#36454f'],
  'charcoal-hex-code': ['#36454f', '#f8f9fa', '#818cf8', '#64748b', '#111827'],
  'burgundy-hex-code': ['#800020', '#722f37', '#ffd700', '#000080', '#fff8f0'],
  'burgundy-color-palette': ['#800020', '#ffd700', '#000080', '#fff8f0', '#e8b4b8'],
  'c4b5fd-color': ['#c4b5fd', '#7c3aed', '#ede9fe', '#111827', '#fffbec'],
  'lavender-hex-code': ['#e6e6fa', '#b57edc', '#9370db', '#734f96', '#4b0082'],
  'pink-purple-color-name': ['#ff69b4', '#ff00ff', '#e0b0ff', '#9966cc', '#374151'],
  'discord-dark-mode-colors': ['#313338', '#2b2d31', '#1e1f22', '#dbdee1', '#5865f2'],
  'spotify-dark-mode-colors': ['#121212', '#181818', '#282828', '#1db954', '#b3b3b3'],
  'notion-dark-mode-colors': ['#191919', '#202020', '#2f2f2f', '#e6e6e6', '#2383e2'],
  'instagram-dark-mode-colors': ['#000000', '#121212', '#262626', '#0095f6', '#dd2a7b'],
  'slack-dark-mode-colors': ['#1a1d21', '#22252a', '#2c2d30', '#1d9bd1', '#d1d2d3'],
  'whatsapp-dark-mode-colors': ['#111b21', '#202c33', '#2a3942', '#25d366', '#e9edef'],
  'youtube-dark-mode-colors': ['#0f0f0f', '#212121', '#272727', '#ff0000', '#aaaaaa'],
  'vscode-dark-mode-colors': ['#1e1e1e', '#252526', '#333333', '#007acc', '#d4d4d4'],
  'github-dark-mode-colors': ['#0d1117', '#161b22', '#30363d', '#2f81f7', '#e6edf3'],
  'figma-dark-mode-colors': ['#2c2c2c', '#1e1e1e', '#383838', '#0d99ff', '#9747ff'],
  'chrome-dark-mode-colors': ['#202124', '#292a2d', '#3c4043', '#8ab4f8', '#e8eaed'],
  'telegram-dark-mode-colors': ['#0e1621', '#17212b', '#182533', '#2aabee', '#2b5278'],
  'ios-dark-mode-colors': ['#000000', '#1c1c1e', '#2c2c2e', '#0a84ff', '#ffffff'],
  'reddit-dark-mode-colors': ['#0b1416', '#1a1a1b', '#272729', '#ff4500', '#d7dadc'],
  'twitter-dark-mode-colors': ['#000000', '#16181c', '#2f3336', '#1d9bf0', '#e7e9ea'],
  'linkedin-dark-mode-colors': ['#000000', '#1b1f23', '#38434f', '#70b5f9', '#ffffff'],
  'yellow-green-hex-code': ['#9acd32', '#7fff00', '#32cd32', '#000080', '#374151'],
  'app-dark-mode-colors': ['#000000', '#0d1117', '#1a1d21', '#121212', '#1e1e1e'],
  'dark-mode-color-palette': ['#121212', '#1e1e1e', '#3f3f46', '#f5f5f5', '#818cf8'],
  'navy-blue-color-palette': ['#000080', '#ffd700', '#ff6b6b', '#6ee7b7', '#f472b6'],
  'navy-blue-hex-code': ['#000080', '#4682b4', '#ffd700', '#ffffff', '#ff6b6b'],
  'sage-green-hex-code': ['#b2ac88', '#e2725b', '#fffdd0', '#36454f', '#87a96b'],
  'terracotta-hex-code': ['#e2725b', '#b2ac88', '#fffdd0', '#000080', '#9e9e9e'],
  'how-to-generate-color-palette-for-brand': ['#1e3a8a', '#f59e0b', '#f8fafc', '#0f766e', '#334155'],
  'best-neutral-colors-pair-with-brand': ['#1c1917', '#57534e', '#a8a29e', '#e7e5e4', '#fafaf9'],
  'ecommerce-color-palettes-product-first-vs-brand-first': ['#2563eb', '#0ea5e9', '#f59e0b', '#ef4444', '#111827'],
  'accessible-dark-mode-color-palette': ['#0a0a0a', '#171717', '#3f3f46', '#e4e4e7', '#818cf8'],
  'accessibility-color-contrast-checker': ['#111827', '#ffffff', '#000080', '#9ca3af', '#10b981'],
  'wcag-accessible-buttons-and-links': ['#ffffff', '#1e40af', '#1d4ed8', '#1e293b', '#0ea5e9'],
  'what-color-does-red-and-yellow-make': ['#ff0000', '#ffff00', '#ff8000', '#ffb300', '#ffe600'],
  'what-color-does-blue-and-yellow-make': ['#0000ff', '#ffff00', '#008000', '#47b300', '#7acc00'],
  'what-color-does-red-and-white-make': ['#ff0000', '#ffffff', '#ff8080', '#ffcccc', '#ffe6e6'],
  'what-color-does-pink-and-purple-make': ['#ff69b4', '#c0359a', '#800080', '#e654aa', '#99158a'],
  'pink-and-blue-color': ['#ff69b4', '#8034da', '#0000ff', '#b2ac88', '#fffbec'],
  'sunset-color-palette': ['#f97316', '#ef4444', '#ec4899', '#8b5cf6', '#f59e0b'],
  'terracotta-color-palette': ['#e2725b', '#b2ac88', '#fffdd0', '#000080', '#b7410e'],
};

// Static blog posts data
const staticPosts = [
  {
    _id: '52',
    title: 'The Lightest Gray Text That Passes WCAG: Exact Hex Values for 21 Backgrounds',
    slug: { current: 'accessible-gray-text-color' },
    excerpt:
      'On white, #767676 is the lightest gray that passes WCAG AA. We found the limit for 21 light and dark backgrounds and show why Tailwind gray-500 fails on gray-100 and Bootstrap .text-secondary fails in dark mode.',
    publishedAt: '2026-12-15',
  },
  {
    _id: '51',
    title: 'Which CSS Named Colors Are Accessible? All 148 Tested for WCAG Contrast',
    slug: { current: 'css-named-colors-contrast' },
    excerpt:
      'We scored every CSS color name as text on white and on a dark-mode background. Only 32 pass on white: plain red and gray do not, and no orange name passes at all.',
    publishedAt: '2026-12-08',
  },
  {
    _id: '50',
    title: 'Do Bootstrap, Tailwind and Material UI Button Colors Pass WCAG? 22 Colors Tested',
    slug: { current: 'ui-framework-button-color-contrast' },
    excerpt:
      'We scored the default button colors of Bootstrap 5.3, Tailwind CSS and Material UI with the WCAG formula. Only half pass with white text, and three barely make it.',
    publishedAt: '2026-12-06',
  },
  {
    _id: '60',
    title: 'Dark Mode Colors of 12 Popular Apps, Compared (Hex Codes + Contrast Ratios)',
    slug: { current: 'app-dark-mode-colors' },
    excerpt:
      'Slack, iOS, Telegram, Spotify, Chrome, Notion, X, GitHub, Reddit, VS Code, LinkedIn and Figma dark themes side by side, with the WCAG contrast ratio of every color.',
    publishedAt: '2026-11-09',
  },
  {
    _id: '2',
    title: 'Color Palette Ideas for Small Business: A Practical Guide',
    slug: { current: 'color-palette-ideas-for-small-business' },
    excerpt: 'Practical color palette ideas for small business: how many colors to use, industry examples, and where to apply them on your website and branding.',
    publishedAt: '2026-02-08',
  },
  {
    _id: '12',
    title: 'Forest Green Hex Code, RGB & 10 Dark/Light Shades (+ Canva)',
    slug: { current: 'forest-green-hex-code' },
    excerpt:
      'Copy the official forest green hex code, RGB & HTML color values, plus 10 dark pine, hunter & emerald shades, UI palettes, and 1-click Canva swatches.',
    publishedAt: '2026-04-11',
  },
  {
    _id: '20',
    title: 'Olive Green Hex Code: #808000 — Copy + RGB, Shades & Pairings',
    slug: { current: 'olive-green-hex-code' },
    excerpt:
      'Olive green hex code is #808000. Copy instantly. RGB(128,128,0), 10 olive shades, palette pairings with terracotta and navy. One click copy.',
    publishedAt: '2026-05-21',
  },
  {
    _id: '29',
    title: 'Dusty Rose Hex Code: #DCAE96 — Copy + RGB, Shades & Pairings',
    slug: { current: 'dusty-rose-hex-code' },
    excerpt:
      'Dusty rose hex code is #DCAE96. Copy instantly. RGB(220,174,150), 10 dusty rose shades, palette pairings with sage, navy and cream. One click copy.',
    publishedAt: '2026-06-11',
  },
  {
    _id: '30',
    title: 'Charcoal Hex Code: #36454F — Copy + RGB, Shades & Dark Palettes',
    slug: { current: 'charcoal-hex-code' },
    excerpt:
      'Charcoal hex code is #36454F. Copy instantly. RGB(54,69,79), 10 charcoal shades, dark color palette pairings. Perfect for dark UI and professional design.',
    publishedAt: '2026-06-11',
  },
  {
    _id: '27',
    title: 'Yellow Green Hex Code: #9ACD32 — Shades, RGB & Palette Pairings',
    slug: { current: 'yellow-green-hex-code' },
    excerpt:
      'Yellow green hex code is #9ACD32. Copy hex codes for yellow-green shades, see palette pairings and find out what colors go with yellow-green.',
    publishedAt: '2026-05-30',
  },
  {
    _id: '28',
    title: 'Dark Mode Color Palette: Hex Codes, Backgrounds & UI Examples',
    slug: { current: 'dark-mode-color-palette' },
    excerpt:
      'Build a dark mode color palette with hex codes for backgrounds, surfaces, text and accents. WCAG-compliant dark mode examples included.',
    publishedAt: '2026-05-30',
  },
  {
    _id: '21',
    title: 'Burgundy Hex Code #800020 — 10 Shades + Palettes',
    slug: { current: 'burgundy-hex-code' },
    excerpt:
      'Burgundy hex code #800020 (RGB 128,0,32) plus 10 wine-to-oxblood shades, gold & cream pairings, luxury palette schemes.',
    publishedAt: '2026-05-21',
  },
  {
    _id: '14',
    title: 'Navy Blue Hex Code #000080 — Canva + 10 Shades',
    slug: { current: 'navy-blue-hex-code' },
    excerpt:
      'Navy blue hex code #000080 (RGB 0,0,128) plus 10 navy shades, gold & white pairings, Canva steps & complete palette schemes.',
    publishedAt: '2026-05-10',
  },
  {
    _id: '15',
    title: 'Sage Green Hex Code #B2AC88 — 10 Shades + Canva',
    slug: { current: 'sage-green-hex-code' },
    excerpt:
      'Sage green hex code #B2AC88 (RGB 178,172,136) plus 10 sage shades, dark & light sage codes, palette pairings & step-by-step Canva instructions.',
    publishedAt: '2026-05-11',
  },
  {
    _id: '16',
    title: 'Terracotta Hex Code #E2725B — 10 Shades + Canva',
    slug: { current: 'terracotta-hex-code' },
    excerpt:
      'Terracotta hex code #E2725B (RGB 226,114,91) plus 10 terracotta shades, sage pairings, palette schemes & Canva steps.',
    publishedAt: '2026-05-12',
  },
  {
    _id: '17',
    title: 'The 60-30-10 Color Rule: How to Use It for Web & Brand Design',
    slug: { current: '60-30-10-color-rule' },
    excerpt:
      'The 60-30-10 rule makes color easy: 60% dominant, 30% secondary, 10% accent. Learn how to apply it to websites and brands with real hex code examples.',
    publishedAt: '2026-05-13',
  },
  {
    _id: '3',
    title: 'How to Generate a Color Palette for a Brand',
    slug: { current: 'how-to-generate-color-palette-for-brand' },
    excerpt:
      'Steps and factors for generating a brand color palette: what influences brand colors, common mistakes, and tools for keeping palettes consistent.',
  },
  {
    _id: '8',
    title: 'Best Neutral Colors to Pair With Your Brand Color',
    slug: { current: 'best-neutral-colors-pair-with-brand' },
    excerpt: 'Neutral colors for branding: grays, off-whites, and warm vs cool neutrals that pair with blue, green, and any brand color. Plus contrast-safe text and background combos.',
    publishedAt: '2026-03-15',
  },
  {
    _id: '9',
    title: 'E-commerce Color Palettes: Product-First vs Brand-First Approaches',
    slug: { current: 'ecommerce-color-palettes-product-first-vs-brand-first' },
    excerpt: 'Learn ecommerce color palette strategies: product-first vs brand-first store colors, with hex examples and WCAG-safe testing using our palette generator and contrast checker.',
    publishedAt: '2026-03-19',
  },
  {
    _id: '25',
    title: 'Accessibility Color Contrast Checker — Free WCAG & ADA Tool',
    slug: { current: 'accessibility-color-contrast-checker' },
    excerpt:
      'Instantly check if your colors meet WCAG AA, AAA and ADA accessibility standards. Free tool — no signup. Used by designers and developers worldwide.',
    publishedAt: '2026-05-21',
  },
  {
    _id: '10',
    title: 'How to Build an Accessible Dark Mode Color Palette (With Hex Examples)',
    slug: { current: 'accessible-dark-mode-color-palette' },
    excerpt:
      'Define canvas, surface, text, and accent roles for dark UI. Three WCAG-oriented palette examples with hex codes, plus how to test with a contrast checker and palette generator.',
    publishedAt: '2026-04-01',
  },
  {
    _id: '11',
    title: 'WCAG Contrast for Buttons and Links: Hex Examples for Web UI',
    slug: { current: 'wcag-accessible-buttons-and-links' },
    excerpt:
      'Pick link and button colors that pass WCAG AA: filled CTAs, outline buttons, dark bands, focus rings—with hex swatches next to each tip and our contrast checker to verify.',
    publishedAt: '2026-04-02',
  },
  {
    _id: '22',
    title: 'What Color Does Red and Yellow Make? Orange — Hex Codes & Mixing Guide',
    slug: { current: 'what-color-does-red-and-yellow-make' },
    excerpt:
      'Red and yellow make orange when mixed. See exact hex codes for every red-yellow mix ratio, explore orange shades, and try our free color mixer tool.',
    publishedAt: '2026-05-21',
  },
  {
    _id: '23',
    title: 'What Color Does Blue and Yellow Make? Green — Hex Codes & Mixing Guide',
    slug: { current: 'what-color-does-blue-and-yellow-make' },
    excerpt:
      'Blue and yellow make green as paint but gray on a screen. See hex codes for seven blue-yellow ratios, compare both results, and try any ratio in the mixer.',
    publishedAt: '2026-05-21',
  },
  {
    _id: '24',
    title: 'What Color Does Red and White Make? Pink — Hex Codes & Shades',
    slug: { current: 'what-color-does-red-and-white-make' },
    excerpt:
      'Red and white make pink when mixed. See exact hex codes for every red-white ratio, explore pink shades, and try our free color mixer tool.',
    publishedAt: '2026-05-21',
  },
  {
    _id: '27b',
    title: 'What Color Does Pink and Purple Make? 7 Mix Ratios & Swatches',
    slug: { current: 'what-color-does-pink-and-purple-make' },
    excerpt:
      'See the exact shades pink and purple make across 7 mixing ratios (90/10 to 10/90)—compare visual swatches for paint & digital UI and copy hex codes.',
    publishedAt: '2026-06-05',
  },
  {
    _id: '28',
    title: 'Sunset Color Palette: Hex Codes, RGB Values & Design Examples',
    slug: { current: 'sunset-color-palette' },
    excerpt:
      'Sunset color palette hex codes: orange #F97316, pink #EC4899, purple #8B5CF6, red #EF4444. Copy RGB values and see UI examples for warm creative brands.',
    publishedAt: '2026-06-01',
  },
  {
    _id: '32',
    title: 'Pink Purple Color Name — Mauve #E0B0FF + Magenta',
    slug: { current: 'pink-purple-color-name' },
    excerpt:
      'What color is between pink and purple? Mauve #E0B0FF, magenta #FF00FF, fuchsia #FF77FF. Copy every pink-purple hex name instantly.',
    publishedAt: '2026-06-05',
  },
  {
    _id: '33',
    title: 'Discord Dark Mode Color Palette: Hex Codes & Background Colors',
    slug: { current: 'discord-dark-mode-colors' },
    excerpt:
      'Discord dark mode hex codes: background #313338, dark #2B2D31, darker #1E1F22, darkest #111214. Copy all Discord dark theme colors instantly.',
    publishedAt: '2026-06-05',
  },
  {
    _id: '42',
    title: 'Instagram Dark Mode Colors: Every Hex Code (#000000 & Gradient)',
    slug: { current: 'instagram-dark-mode-colors' },
    excerpt:
      'Instagram dark mode hex codes: background #000000, surface #121212, blue #0095F6, plus the story-ring gradient. Copy every Instagram color instantly.',
    publishedAt: '2026-07-02',
  },
  {
    _id: '44',
    title: 'WhatsApp Dark Mode Colors: Every Hex Code (#111B21 & Green)',
    slug: { current: 'whatsapp-dark-mode-colors' },
    excerpt:
      'WhatsApp dark mode hex codes: background #111B21, panel #202C33, green #25D366, text #E9EDEF. Copy every WhatsApp UI color instantly.',
    publishedAt: '2026-07-09',
  },
  {
    _id: '45',
    title: 'YouTube Dark Mode Colors: Every Hex Code (#0F0F0F & Red)',
    slug: { current: 'youtube-dark-mode-colors' },
    excerpt:
      'YouTube dark mode hex codes: background #0F0F0F, elevated #212121, text #FFFFFF, red #FF0000. Copy every YouTube dark theme color.',
    publishedAt: '2026-07-16',
  },
];

export { CARD_PALETTES };

export default function BlogPage() {
  return (
    <BlogClient
      posts={staticPosts.map((post) => ({
        ...post,
        publishedAt: getBlogArticleDatePublished(post.slug.current) ?? post.publishedAt,
      }))}
      cardPalettes={CARD_PALETTES}
    />
  )
}
