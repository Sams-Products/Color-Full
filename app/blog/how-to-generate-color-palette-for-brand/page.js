import Link from 'next/link';
import InlineTagLink from '../../components/InlineTagLink';
import { buildPageMetadata } from '../../../lib/buildPageMetadata';
import BlogArticleSchema from '../components/BlogArticleSchema';
import {
  getBlogArticleSchema,
  getBlogArticleDatePublished,
  BLOG_ARTICLE_DATE_MODIFIED,
} from '../../../lib/getBlogArticleSchema';
import BlogBreadcrumbs from '../components/BlogBreadcrumbs';
import AuthorByline from '../components/AuthorByline';
import WorkedExample from './WorkedExample';

export const metadata = buildPageMetadata({
  path: '/blog/how-to-generate-color-palette-for-brand',
  title: 'How to Generate a Color Palette for a Brand',
  description:
    'Steps and factors for generating a brand color palette. What influences brand colors, common mistakes, and tools for creating consistent palettes.',
  keywords: ['brand palette', 'color generation', 'logo colors', 'design system', 'Theme & Color'],
});
const articleSchema = getBlogArticleSchema(
  'How to Generate a Color Palette for a Brand',
  'Steps and factors for generating a brand color palette. What influences brand colors, common mistakes, and tools for creating consistent palettes.',
  'how-to-generate-color-palette-for-brand',
  getBlogArticleDatePublished('how-to-generate-color-palette-for-brand'),
  BLOG_ARTICLE_DATE_MODIFIED
);


const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How many colors should a brand palette have?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most brand palettes use three to seven colors: one primary, one or two secondaries, neutrals for text and backgrounds, and optional semantic colors (success, warning, error). A smaller set is easier to enforce across teams.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I choose a brand primary color?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Start from your logo, industry norms, audience expectations, and accessibility needs. Lock the primary in hex, then derive secondaries with color theory (analogous or complementary harmonies) rather than picking unrelated swatches.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the fastest way to generate a brand color palette?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Paste your brand primary into a palette generator, explore monochromatic and complementary harmonies, add neutrals, then run text-on-background pairs through a contrast checker before documenting hex codes in a style guide.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I document a brand color palette?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Name each color (Primary, Surface, Text), list hex and RGB values, show usage rules (buttons vs. backgrounds), and share the file with design, development, and vendors. Map hex to CSS variables or design tokens for code.',
      },
    },
  ],
};

export default function HowToGenerateColorPaletteForBrandPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-12">
      <BlogArticleSchema schema={articleSchema} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-3">
        <div className="max-w-4xl mx-auto">
          <BlogBreadcrumbs postTitle={articleSchema.headline} slug="how-to-generate-color-palette-for-brand" />
        </div>
      </div>


      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <article>
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
              How to Generate a Color Palette for a Brand
            </h1>
            <AuthorByline variant="block" className="text-gray-500 dark:text-gray-400 -mt-3" />
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              A brand color palette is a defined set of colors used consistently across a company&apos;s touchpoints: logo, website, marketing, and product. Generating a palette involves choosing a primary color that reflects the brand, then deriving secondary and accent colors using color theory. This article covers what a brand palette is, what influences it, how to build one, common mistakes, and tools that help.
            </p>
          </header>

          <section className="mb-10 text-gray-600 dark:text-gray-400">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              What Is a Brand Color Palette
            </h2>
            <p className="mb-4 leading-relaxed">
              A brand color palette is a limited set of colors (typically three to seven) that represent the brand and are used in all visual communications. It usually includes a primary color (the main brand color), one or two secondary colors, and neutrals for text and backgrounds. Some brands add accent colors for calls to action or highlights.
            </p>
            <p className="leading-relaxed">
              The palette is documented with exact values (hex, RGB, or CMYK) so that designers, developers, and vendors use the same colors everywhere. Consistency builds recognition and avoids off-brand visuals. A well-defined palette also simplifies decisions: instead of picking new colors for each project, teams choose from the approved set.
            </p>
          </section>

          <section className="mb-10 text-gray-600 dark:text-gray-400">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Factors That Influence Brand Colors
            </h2>
            <p className="mb-4 leading-relaxed">
              Industry norms influence color choices: finance and healthcare often use blues for trust; eco and wellness brands lean toward greens; luxury brands use black, gold, or deep tones. Competitor palettes matter too: standing out while staying within category expectations helps recognition.
            </p>
            <p className="mb-4 leading-relaxed">
              Audience and culture affect how colors are perceived. Age, region, and context change associations. A color that reads as premium in one market may read differently elsewhere. Accessibility is another factor: text and background pairs must meet contrast guidelines (e.g. WCAG AA) so that all users can read content.
            </p>
            <p className="leading-relaxed">
              Existing assets (logo, legacy materials) often constrain the primary color. When rebranding, teams may expand or refine the palette while keeping one anchor color for continuity. Technical constraints also apply: colors must work on screen and in print, and hex or RGB values must be shared with developers and vendors.
            </p>
          </section>

          <section className="mb-10 text-gray-600 dark:text-gray-400">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Steps to Generate a Color Palette
            </h2>
            <p className="mb-4 leading-relaxed">
              Start with one primary color. It may come from the logo, a mood board, or a strategic choice (e.g. blue for trust). Lock that color in hex or RGB so it can be reused exactly. Then use color theory to derive related colors: analogous (neighboring hues), complementary (opposite for contrast), or triadic (evenly spaced) for variety.
            </p>
            <p className="mb-4 leading-relaxed">
              Add neutrals: a dark color for text, a light color for backgrounds, and one or two grays for borders and secondary text. Ensure that the primary text-on-background pair meets contrast requirements. Define semantic colors if needed: success (e.g. green), warning (e.g. amber), error (e.g. red). Keep the total palette small (three to seven colors) so it stays manageable.
            </p>
            <p className="mb-4 leading-relaxed">
              Document the palette in a style guide with names (e.g. Brand Primary, Surface, Text) and values. Share hex codes with developers for web and app; provide CMYK or Pantone for print. Test the palette in real layouts: buttons, cards, and long-form text — use our{' '}
              <InlineTagLink href="/tools/color-palette-preview">color palette preview tool</InlineTagLink> to see all five roles on dashboard, landing page, and mobile mockups before handoff. Adjust if any combination fails contrast or feels off-brand.
            </p>
          </section>

          <WorkedExample />

          <section className="mb-10 text-gray-600 dark:text-gray-400">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Common Mistakes Designers Make
            </h2>
            <p className="mb-4 leading-relaxed">
              Using too many colors dilutes the palette and makes consistency harder. Stick to a small set and repeat them. Ignoring contrast leads to unreadable text or failed accessibility audits. Always check text-on-background pairs with a contrast checker before finalizing.
            </p>
            <p className="mb-4 leading-relaxed">
              Choosing colors only on screen can cause surprises in print. If the brand will appear in both, test in both and define print-safe values (CMYK or Pantone). Skipping documentation leads to drift: without hex codes and names, different people will use slightly different shades. Finally, copying a competitor&apos;s palette too closely can blur brand identity; use competitors as reference, not as a template.
            </p>
          </section>

          <section className="mb-10 text-gray-600 dark:text-gray-400">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Tools for Generating Brand Color Palettes
            </h2>
            <p className="mb-4 leading-relaxed">
              A <InlineTagLink href="/tools/palette-generator">color palette generator</InlineTagLink> takes a base color and produces harmonies (monochromatic, analogous, complementary, triadic, and others) with hex codes. Designers can paste a brand primary and get a full set of options in seconds. This speeds up exploration and keeps relationships between colors consistent.
            </p>
            <p className="mb-4 leading-relaxed">
              Contrast checkers verify that text and background pairs meet WCAG AA or AAA. Use them after generating a palette to ensure that the neutrals and primary work for body text and buttons. Design tools (Figma, Sketch, Adobe XD) support style libraries where you can save palette colors and reuse them across files. For code, design tokens or CSS variables keep palette values in one place so that design and development stay in sync.
            </p>
            <p className="leading-relaxed">
              Using a <InlineTagLink href="/tools/palette-generator">color palette generator</InlineTagLink> for brand work reduces guesswork and keeps palettes consistent. Combine it with contrast checking and clear documentation for a brand palette that works across channels and meets accessibility standards.
            </p>
          </section>

          <p className="mb-10 text-gray-600 dark:text-gray-400 leading-relaxed">
            Apply proportions with the <InlineTagLink href="/blog/60-30-10-color-rule">60-30-10 color rule</InlineTagLink>, browse{' '}
            <InlineTagLink href="/blog/color-palette-ideas-for-small-business">small business color palettes</InlineTagLink> for industry examples, and{' '}
            <InlineTagLink href="/tools/color-palette-preview">preview your palette on a real website</InlineTagLink> before handoff.
          </p>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">FAQ</h2>
            <dl className="space-y-6">
              {faqSchema.mainEntity.map((item) => (
                <div key={item.name}>
                  <dt className="font-semibold text-gray-900 dark:text-white">{item.name}</dt>
                  <dd className="mt-1 text-gray-600 dark:text-gray-400 leading-relaxed">{item.acceptedAnswer.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>
      </div>
    </div>
  );
}
