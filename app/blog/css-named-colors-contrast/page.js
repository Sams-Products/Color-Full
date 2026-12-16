import Link from 'next/link';
import InlineTagLink from '../../components/InlineTagLink';
import BlogArticleSchema from '../components/BlogArticleSchema';
import BlogBreadcrumbs from '../components/BlogBreadcrumbs';
import AuthorByline from '../components/AuthorByline';
import CopyableHex from '../forest-green-hex-code/CopyableHex';
import { buildPageMetadata } from '../../../lib/buildPageMetadata';
import { getBlogArticleSchema, getBlogArticleDatePublished } from '../../../lib/getBlogArticleSchema';
import { contrastBetween } from '../../../lib/textContrast';
import { CSS_NAMED_COLORS } from '../../../lib/cssNamedColors';

const SLUG = 'css-named-colors-contrast';
const TITLE = 'Which CSS Named Colors Are Accessible? All 148 Tested for WCAG Contrast';
const DESCRIPTION =
  'We scored every CSS named color as text on white and on a dark-mode background. See which names pass WCAG AA, which pass only for large text, and the smallest change that fixes red, gray, orange and the rest.';

export const metadata = buildPageMetadata({
  path: `/blog/${SLUG}`,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'css named colors contrast',
    'accessible css color names',
    'is red text accessible',
    'css color names wcag',
    'named colors on white background',
    'accessible gray text color',
    'Theme & Color',
  ],
  openGraphType: 'article',
  openGraph: {
    publishedTime: '2026-12-08T00:00:00.000Z',
    modifiedTime: '2026-12-08T00:00:00.000Z',
  },
});

const articleSchema = getBlogArticleSchema(TITLE, DESCRIPTION, SLUG, getBlogArticleDatePublished(SLUG));

/** Dark-mode surface used for the second test: the common Material Design dark background. */
const DARK = '#121212';

/** Mix a colour with black (same "shade" maths as the tint & shade generator). */
function shade(hex, percent) {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `#${channels
    .map((c) => Math.round(c * (1 - percent / 100)).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`;
}

/** Smallest amount of black (1% steps) that lets the colour reach 4.5:1 as text on white. */
function fixOnWhite(hex) {
  for (let percent = 1; percent <= 80; percent += 1) {
    const candidate = shade(hex, percent);
    const score = contrastBetween(candidate, '#FFFFFF');
    if (score.ratio >= 4.5) return { percent, hex: candidate, score };
  }
  return null;
}

/* Names that share a hex value with another name. */
const HEX_COUNT = CSS_NAMED_COLORS.reduce((acc, c) => ({ ...acc, [c.hex]: (acc[c.hex] || 0) + 1 }), {});
const DISTINCT = Object.keys(HEX_COUNT).length;

const ROWS = CSS_NAMED_COLORS.map((c) => {
  const white = contrastBetween(c.hex, '#FFFFFF');
  const dark = contrastBetween(c.hex, DARK);
  return { ...c, white, dark, fix: white.ratio >= 4.5 ? null : fixOnWhite(c.hex) };
});
const BY_NAME = Object.fromEntries(ROWS.map((r) => [r.name, r]));
const SORTED = [...ROWS].sort((a, b) => b.white.ratio - a.white.ratio || a.name.localeCompare(b.name));

const whiteAA = SORTED.filter((r) => r.white.ratio >= 4.5);
const whiteAAA = SORTED.filter((r) => r.white.ratio >= 7);
const whiteLarge = SORTED.filter((r) => r.white.ratio >= 3 && r.white.ratio < 4.5);
const whiteFail = SORTED.filter((r) => r.white.ratio < 3);
const darkAA = SORTED.filter((r) => r.dark.ratio >= 4.5);
const neither = SORTED.filter((r) => r.white.ratio < 4.5 && r.dark.ratio < 4.5);
const both = SORTED.filter((r) => r.white.ratio >= 4.5 && r.dark.ratio >= 4.5);

const EVERYDAY = [
  'red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'brown',
  'gray', 'teal', 'navy', 'crimson', 'tomato', 'gold', 'magenta', 'cyan',
].map((n) => BY_NAME[n]);

const red = BY_NAME.red;
const gray = BY_NAME.gray;
const darkgray = BY_NAME.darkgray;
const dimgray = BY_NAME.dimgray;
const orange = BY_NAME.orange;
const green = BY_NAME.green;
const blue = BY_NAME.blue;

const FAQ = [
  {
    question: 'Is the CSS color red accessible on a white background?',
    answer: `Not for normal-size text. red (${red.hex}) scores ${red.white.label} on white, under the 4.5:1 WCAG AA asks for body text, so it only passes for large or bold text. Darkening it by ${red.fix.percent}% to ${red.fix.hex} gets it to ${red.fix.score.label}. The named colours crimson, firebrick and darkred all pass as they are.`,
  },
  {
    question: 'What is the lightest gray that passes WCAG on white?',
    answer: `#767676, which scores ${contrastBetween('#767676', '#FFFFFF').label}. The CSS name gray (${gray.hex}) is too light at ${gray.white.label}. The nearest named gray that passes is dimgray (${dimgray.hex}) at ${dimgray.white.label}.`,
  },
  {
    question: 'Why is darkgray lighter than gray in CSS?',
    answer: `The names come from two older colour lists. gray was taken from the HTML 4 set, where it is ${gray.hex}, while darkgray came from the X11 colour list, where it is ${darkgray.hex}. The result is that darkgray scores only ${darkgray.white.label} on white, against ${gray.white.label} for gray.`,
  },
  {
    question: 'How many CSS named colors pass WCAG AA on white?',
    answer: `${whiteAA.length} of the ${ROWS.length} names (including black) reach 4.5:1 as text on white, and ${whiteAAA.length} of those reach the stricter 7:1 AAA level. Another ${whiteLarge.length} pass only for large text, and ${whiteFail.length} fail even that.`,
  },
  {
    question: 'Is there any orange CSS named color that works as text on white?',
    answer: `No. Every orange in the list fails AA on white; orangered comes closest at ${BY_NAME.orangered.white.label}. Use a darker custom value instead, such as ${orange.fix.hex} (orange darkened by ${orange.fix.percent}%), or the brownish named colours sienna and saddlebrown, which pass.`,
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

const BADGE = {
  AAA: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  AA: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  'AA large': 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200',
  Fail: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200',
};
const BADGE_TEXT = { AAA: 'AAA', AA: 'AA', 'AA large': 'Large only', Fail: 'Fails' };

function Score({ score }) {
  return (
    <span className="whitespace-nowrap">
      <span className="font-mono tabular-nums">{score.label}</span>{' '}
      <span className={`ml-1 rounded-full px-2 py-0.5 text-xs font-semibold ${BADGE[score.level]}`}>
        {BADGE_TEXT[score.level]}
      </span>
    </span>
  );
}

function Sample({ hex, on }) {
  return (
    <span
      className="inline-flex h-8 w-12 items-center justify-center rounded-md border border-gray-200 dark:border-gray-700 text-base font-semibold"
      style={{ backgroundColor: on, color: hex }}
      aria-hidden
    >
      Aa
    </span>
  );
}

function Chip({ row, which }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-700 px-3 py-1 text-sm">
      <span className="inline-block h-3.5 w-3.5 rounded-full border border-black/10" style={{ backgroundColor: row.hex }} aria-hidden />
      <span className="font-medium text-gray-900 dark:text-white">{row.name}</span>
      <span className="font-mono text-xs text-gray-500 dark:text-gray-400">{row[which].label}</span>
    </li>
  );
}

function list(rows) {
  const n = rows.map((r) => r.name);
  if (n.length <= 1) return n.join('');
  return `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`;
}

const H2 = 'text-2xl font-bold text-gray-900 dark:text-white mb-4';
const P = 'text-gray-700 dark:text-gray-300 leading-relaxed mb-4';
const STRONG = 'text-gray-900 dark:text-white';
const TH = 'px-3 sm:px-4 py-2.5 font-semibold';
const TD = 'px-3 sm:px-4 py-2.5';

export default function CssNamedColorsContrastPage() {
  return (
    <article className="min-h-screen bg-white dark:bg-gray-900">
      <BlogArticleSchema schema={articleSchema} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-3">
        <div className="max-w-4xl mx-auto">
          <BlogBreadcrumbs postTitle={TITLE} slug={SLUG} />
        </div>
      </div>

      <section className="bg-gradient-to-br from-slate-900 via-rose-900 to-amber-700 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog" className="inline-flex items-center text-rose-100 hover:text-white mb-6 transition-colors text-sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Blog
            </Link>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight">{TITLE}</h1>
            <AuthorByline variant="block" className="text-white/90" />
            <p className="text-lg md:text-xl font-medium text-rose-50/95 leading-relaxed border-l-4 border-amber-300 bg-white/10 pl-5 pr-4 py-4 rounded-r-xl">
              Only {whiteAA.length} of the {ROWS.length} CSS colour names pass WCAG AA as text on a white page. Plain{' '}
              <code className="font-mono">red</code> and <code className="font-mono">gray</code> are not among them, and
              no orange name passes at all.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="max-w-4xl mx-auto">
          <section className="mb-10">
            <h2 className={H2}>Why Test Named Colors?</h2>
            <p className={P}>
              Named colours such as <code className="font-mono">red</code>, <code className="font-mono">gray</code> and{' '}
              <code className="font-mono">teal</code> turn up everywhere: quick prototypes, CSS tutorials, error messages
              written in a hurry, email templates and charts. They are easy to type and easy to remember, so they often
              ship without anyone checking whether the text is readable.
            </p>
            <p className={P}>
              We took all {ROWS.length} names from the CSS Color Level 4 specification ({DISTINCT} distinct colours,
              because a few have two spellings, such as gray and grey) and scored each one as text colour on two
              backgrounds: plain white, and {DARK}, the dark surface many dark-mode designs use. The scores come from
              the WCAG 2.x contrast formula, the same code behind our{' '}
              <InlineTagLink href="/tools/contrast-checker">contrast checker</InlineTagLink>.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>The Short Version</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300 leading-relaxed">
              <li>
                <strong className={STRONG}>On white:</strong> {whiteAA.length} names pass AA (4.5:1), {whiteLarge.length}{' '}
                pass only for large text, and {whiteFail.length} fail outright. Most of the list is made of pale tints
                built for backgrounds, not text.
              </li>
              <li>
                <strong className={STRONG}>On a dark {DARK} surface:</strong> {darkAA.length} names pass AA. Dark mode is
                far more forgiving for named colours, because most of them are light or saturated.
              </li>
              <li>
                <strong className={STRONG}>No name passes on both.</strong> Each colour that works on white fails on
                dark, and the other way round, so you cannot pick one named colour for both themes.
              </li>
              <li>
                <strong className={STRONG}>{neither.length} names fail on both:</strong> {list(neither)} sit just under
                4.5:1 on white and on {DARK}.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className={H2}>The Everyday Names</h2>
            <p className={P}>
              These are the names people type most often. The two samples show the colour as text on white and on{' '}
              {DARK}. Where a colour fails on white, the last column gives the smallest darkening that makes it pass.
            </p>
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                      <th scope="col" className={TH}>Name</th>
                      <th scope="col" className={TH}>Sample</th>
                      <th scope="col" className={TH}>On white</th>
                      <th scope="col" className={TH}>On {DARK}</th>
                      <th scope="col" className={TH}>Fix for white</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EVERYDAY.map((row) => (
                      <tr key={row.name} className="border-b border-gray-100 dark:border-gray-800 last:border-0 align-middle">
                        <td className={TD}>
                          <div className="font-medium text-gray-900 dark:text-white font-mono">{row.name}</div>
                          <div className="text-gray-600 dark:text-gray-400"><CopyableHex hex={row.hex} /></div>
                        </td>
                        <td className={TD}>
                          <span className="inline-flex gap-1.5">
                            <Sample hex={row.hex} on="#FFFFFF" />
                            <Sample hex={row.hex} on={DARK} />
                          </span>
                        </td>
                        <td className={TD}><Score score={row.white} /></td>
                        <td className={TD}><Score score={row.dark} /></td>
                        <td className={`${TD} text-gray-700 dark:text-gray-300`}>
                          {row.fix ? (
                            <span className="inline-flex items-center gap-2 whitespace-nowrap">
                              <span className="inline-block h-5 w-5 rounded border border-black/10" style={{ backgroundColor: row.fix.hex }} aria-hidden />
                              <span className="font-mono">{row.fix.hex}</span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">({row.fix.percent}% darker)</span>
                            </span>
                          ) : (
                            <span className="text-gray-400 dark:text-gray-500">Not needed</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className={H2}>What Stands Out</h2>
            <p className={P}>
              <strong className={STRONG}>red is a large-text colour.</strong> At {red.white.label} on white, plain red
              misses AA for body text. It is fine for a bold heading or a 24px warning, but not for the small error
              message under a form field, which is where it is most often used. Darkening it by {red.fix.percent}% to{' '}
              {red.fix.hex} is enough, or switch to crimson ({BY_NAME.crimson.white.label}) or firebrick (
              {BY_NAME.firebrick.white.label}).
            </p>
            <p className={P}>
              <strong className={STRONG}>gray fails, and darkgray is even lighter.</strong> gray ({gray.hex}) scores{' '}
              {gray.white.label}. darkgray ({darkgray.hex}) scores only {darkgray.white.label}, because it came from a
              different source list than gray and is actually the lighter of the two. For grey body or caption text on
              white, use dimgray ({dimgray.white.label}) or the custom value #767676, the lightest neutral grey that
              still passes AA. Our{' '}
              <InlineTagLink href="/blog/accessible-gray-text-color">accessible gray text guide</InlineTagLink> lists
              that limit for 21 light and dark backgrounds.
            </p>
            <p className={P}>
              <strong className={STRONG}>green and blue pass; orange never does.</strong> green ({green.white.label})
              and blue ({blue.white.label}) both clear AA on white. No orange name passes: orange itself scores{' '}
              {orange.white.label} and needs to be darkened by {orange.fix.percent}% ({orange.fix.hex}) before it passes,
              at which point it reads as brown. That is normal for orange and yellow: they are light by nature, so
              orange text on white is almost always a contrast problem.
            </p>
            <p className={P}>
              <strong className={STRONG}>Several passes have little margin.</strong> teal ({BY_NAME.teal.white.label}),
              royalblue ({BY_NAME.royalblue.white.label}) and crimson ({BY_NAME.crimson.white.label}) pass on white,
              but only just. On a light grey panel such as #F1F5F9, teal drops to{' '}
              {contrastBetween(BY_NAME.teal.hex, '#F1F5F9').label} and royalblue to{' '}
              {contrastBetween(BY_NAME.royalblue.hex, '#F1F5F9').label}, both under 4.5:1, and a hover style that
              lightens them fails on white too. Check them against your real background in the{' '}
              <InlineTagLink href="/tools/contrast-checker">contrast checker</InlineTagLink>.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>The {whiteAA.length} Names That Pass as Text on White</h2>
            <p className={P}>
              Sorted from highest contrast to lowest. The first {whiteAAA.length} reach AAA (7:1), the rest reach AA
              (4.5:1). These are safe for normal-size text on a white page.
            </p>
            <ul className="flex flex-wrap gap-2 mb-6">
              {whiteAA.map((row) => (
                <Chip key={row.name} row={row} which="white" />
              ))}
            </ul>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Large text only on white ({whiteLarge.length} names)
            </h3>
            <p className={P}>
              These reach 3:1, so they pass for text at 24px or larger, or 18.66px (14pt) bold. Do not use them for
              paragraphs, labels or links in running text.
            </p>
            <ul className="flex flex-wrap gap-2">
              {whiteLarge.map((row) => (
                <Chip key={row.name} row={row} which="white" />
              ))}
            </ul>
          </section>

          <section className="mb-10">
            <h2 className={H2}>Named Colors in Dark Mode</h2>
            <p className={P}>
              On {DARK}, {darkAA.length} of {ROWS.length} names pass AA. Almost everything that is pale or bright works:
              gold, orange, tomato, hotpink, the light blues and every near-white. What fails are the deep colours that
              did well on white, such as navy, darkblue, purple and maroon. They sink into the background.
            </p>
            <p className={P}>
              {both.length === 0
                ? 'Because no name passes on both backgrounds, a site with a light and a dark theme needs a different text colour for each one. '
                : ''}
              If you are building a dark theme, our{' '}
              <InlineTagLink href="/blog/accessible-dark-mode-color-palette">accessible dark mode palette guide</InlineTagLink>{' '}
              covers surface colours, text and accents in more depth.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>Full Results: All {ROWS.length} CSS Named Colors</h2>
            <p className={P}>
              Every name, sorted by contrast on white. Names that share a value (gray and grey, for example) are listed
              separately because both spellings are valid CSS.
            </p>
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto max-h-[720px] overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 z-10">
                    <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                      <th scope="col" className={TH}>Name</th>
                      <th scope="col" className={TH}>Hex</th>
                      <th scope="col" className={TH}>Sample</th>
                      <th scope="col" className={TH}>On white</th>
                      <th scope="col" className={TH}>On {DARK}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SORTED.map((row) => (
                      <tr key={row.name} className="border-b border-gray-100 dark:border-gray-800 last:border-0">
                        <td className={`${TD} font-mono text-gray-900 dark:text-white`}>{row.name}</td>
                        <td className={`${TD} font-mono text-gray-600 dark:text-gray-400`}>{row.hex}</td>
                        <td className={TD}>
                          <span className="inline-flex gap-1.5">
                            <Sample hex={row.hex} on="#FFFFFF" />
                            <Sample hex={row.hex} on={DARK} />
                          </span>
                        </td>
                        <td className={TD}><Score score={row.white} /></td>
                        <td className={TD}><Score score={row.dark} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className={H2}>How to Use This</h2>
            <ol className="list-decimal pl-6 space-y-3 text-gray-700 dark:text-gray-300 leading-relaxed">
              <li>
                <strong className={STRONG}>Use named colours for quick work, not final text styles.</strong> They are
                handy in prototypes, but most of them were never designed for readable text.
              </li>
              <li>
                <strong className={STRONG}>Swap failing names for a passing neighbour.</strong> red becomes crimson or
                firebrick, gray becomes dimgray, steelblue becomes {BY_NAME.steelblue.fix.hex}, orange becomes sienna or
                a darker custom orange.
              </li>
              <li>
                <strong className={STRONG}>Test against your real background.</strong> These scores use pure white and{' '}
                {DARK}. Off-white or tinted backgrounds lower every score a little.
              </li>
              <li>
                <strong className={STRONG}>Build a proper ramp for your brand colour.</strong> The{' '}
                <InlineTagLink href="/tools/tint-shade-generator">tint and shade generator</InlineTagLink> shows every
                step of a colour so you can pick the lightest shade that still passes.
              </li>
            </ol>
          </section>

          <section className="mb-10">
            <h2 className={H2}>How We Tested</h2>
            <p className={P}>
              The {ROWS.length} names and their hex values come from the CSS Color Module Level 4 specification. Each
              colour was scored as text against #FFFFFF and against {DARK} using WCAG 2.x relative luminance. Ratios are
              cut, not rounded, to two decimals, so a colour shown as 4.49:1 really does fail. &ldquo;Large only&rdquo;
              means at least 3:1, the WCAG AA minimum for large text. The fixes mix each colour with black in 1% steps,
              the same maths our tint and shade generator uses, and report the first step that reaches 4.5:1 on white.
            </p>
            <p className={P}>
              Contrast is only one part of readability. Font weight, size and the user&apos;s screen all play a part, and
              colour should never be the only way information is shown, so pair a red error message with an icon or
              clear wording as well.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">FAQ</h2>
            <div className="space-y-6">
              {FAQ.map((item) => (
                <div key={item.question}>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.question}</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mt-10">
            Related:{' '}
            <InlineTagLink href="/blog/ui-framework-button-color-contrast">Bootstrap, Tailwind and Material UI button colours tested</InlineTagLink>,{' '}
            <InlineTagLink href="/blog/accessibility-color-contrast-checker">WCAG contrast rules explained</InlineTagLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
