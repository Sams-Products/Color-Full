import Link from 'next/link';
import InlineTagLink from '../../components/InlineTagLink';
import BlogArticleSchema from '../components/BlogArticleSchema';
import BlogBreadcrumbs from '../components/BlogBreadcrumbs';
import AuthorByline from '../components/AuthorByline';
import CopyableHex from '../forest-green-hex-code/CopyableHex';
import { buildPageMetadata } from '../../../lib/buildPageMetadata';
import { getBlogArticleSchema, getBlogArticleDatePublished } from '../../../lib/getBlogArticleSchema';
import { contrastBetween, formatRatio } from '../../../lib/textContrast';

const SLUG = 'ui-framework-button-color-contrast';
const TITLE = 'Do Bootstrap, Tailwind and Material UI Button Colors Pass WCAG? 22 Colors Tested';
const DESCRIPTION =
  'We ran the default button colors of Bootstrap 5.3, Tailwind CSS and Material UI through the WCAG contrast formula. See which pass with white text, which need black, and the exact darker shade that fixes each one.';

export const metadata = buildPageMetadata({
  path: `/blog/${SLUG}`,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'bootstrap button color contrast',
    'tailwind button contrast',
    'material ui button contrast',
    'wcag button color',
    'accessible button colors',
    'bootstrap primary contrast ratio',
    'Theme & Color',
  ],
  openGraphType: 'article',
  openGraph: {
    publishedTime: '2026-12-06T00:00:00.000Z',
    modifiedTime: '2026-12-06T00:00:00.000Z',
  },
});

const articleSchema = getBlogArticleSchema(TITLE, DESCRIPTION, SLUG, getBlogArticleDatePublished(SLUG));

/* ---------------------------------------------------------------------------------------------
 * Source colours, copied from each framework's documentation (checked 6 December 2026):
 * - Bootstrap 5.3 colour variables: getbootstrap.com/docs/5.3/customize/color
 * - Tailwind CSS v3 palette: v3.tailwindcss.com/docs/customizing-colors
 *   (Tailwind v4 defines its palette in OKLCH; its nearest hex values are close but not identical.)
 * - Material UI default light palette: mui.com/material-ui/customization/palette
 * ------------------------------------------------------------------------------------------- */
const FRAMEWORKS = [
  {
    key: 'bootstrap',
    name: 'Bootstrap 5.3',
    note: 'Base colour variables ($blue is the default primary, $red danger, $green success, $yellow warning, $cyan info).',
    colors: [
      { name: '$blue (primary)', hex: '#0D6EFD' },
      { name: '$red (danger)', hex: '#DC3545' },
      { name: '$green (success)', hex: '#198754' },
      { name: '$yellow (warning)', hex: '#FFC107' },
      { name: '$cyan (info)', hex: '#0DCAF0' },
      { name: '$orange', hex: '#FD7E14' },
      { name: '$purple', hex: '#6F42C1' },
    ],
  },
  {
    key: 'tailwind',
    name: 'Tailwind CSS v3',
    note: 'The shades most often used for solid buttons.',
    colors: [
      { name: 'blue-500', hex: '#3B82F6' },
      { name: 'blue-600', hex: '#2563EB' },
      { name: 'indigo-600', hex: '#4F46E5' },
      { name: 'red-600', hex: '#DC2626' },
      { name: 'green-600', hex: '#16A34A' },
      { name: 'emerald-600', hex: '#059669' },
      { name: 'amber-500', hex: '#F59E0B' },
      { name: 'sky-500', hex: '#0EA5E9' },
      { name: 'orange-500', hex: '#F97316' },
    ],
  },
  {
    key: 'mui',
    name: 'Material UI',
    note: 'Default light-mode palette.main values.',
    colors: [
      { name: 'primary', hex: '#1976D2' },
      { name: 'secondary', hex: '#9C27B0' },
      { name: 'error', hex: '#D32F2F' },
      { name: 'warning', hex: '#ED6C02' },
      { name: 'info', hex: '#0288D1' },
      { name: 'success', hex: '#2E7D32' },
    ],
  },
];

/** Mix a colour with black (the same "shade" maths as our tint & shade generator). */
function shade(hex, percent) {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `#${channels
    .map((c) => Math.round(c * (1 - percent / 100)).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`;
}

/** Smallest amount of black (1% steps) that lets white text reach 4.5:1. */
function fixForWhite(hex) {
  for (let percent = 0; percent <= 60; percent += 1) {
    const candidate = shade(hex, percent);
    const score = contrastBetween('#FFFFFF', candidate);
    if (score.ratio >= 4.5) return { percent, hex: candidate, score };
  }
  return null;
}

const RESULTS = FRAMEWORKS.map((framework) => ({
  ...framework,
  rows: framework.colors.map((color) => {
    const white = contrastBetween('#FFFFFF', color.hex);
    const black = contrastBetween('#000000', color.hex);
    const fix = white.ratio >= 4.5 ? null : fixForWhite(color.hex);
    return { ...color, white, black, fix };
  }),
}));

const ALL = RESULTS.flatMap((f) => f.rows.map((r) => ({ ...r, framework: f.name })));
const whitePass = ALL.filter((r) => r.white.ratio >= 4.5);
const whiteLargeOnly = ALL.filter((r) => r.white.ratio >= 3 && r.white.ratio < 4.5);
const blackOnly = ALL.filter((r) => r.white.ratio < 3);
const closest = [...whiteLargeOnly].sort((a, b) => b.white.ratio - a.white.ratio)[0];
const worstWhite = [...ALL].sort((a, b) => a.white.ratio - b.white.ratio)[0];
const thinPasses = whitePass.filter((r) => r.white.ratio < 4.6);
const biggestFix = [...ALL.filter((r) => r.fix)].sort((a, b) => b.fix.percent - a.fix.percent)[0];
const perFramework = RESULTS.map((f) => ({
  name: f.name,
  total: f.rows.length,
  pass: f.rows.filter((r) => r.white.ratio >= 4.5).length,
}));

const bsPrimary = RESULTS[0].rows[0];
const twBlue500 = RESULTS[1].rows[0];
const twBlue600 = RESULTS[1].rows[1];
const muiPrimary = RESULTS[2].rows[0];

const FAQ = [
  {
    question: 'Does the Bootstrap primary button pass WCAG contrast?',
    answer: `White text on Bootstrap's default blue (${bsPrimary.hex}) scores ${bsPrimary.white.label}. ${
      bsPrimary.white.ratio >= 4.5
        ? 'That passes WCAG AA for normal text, but only just, so any lighter hover or disabled shade will fail.'
        : `That falls short of the 4.5:1 WCAG AA asks for normal text. Darkening it to ${bsPrimary.fix?.hex} fixes it.`
    }`,
  },
  {
    question: 'Is Tailwind blue-500 accessible for buttons?',
    answer: `Not with white text at normal size. White on blue-500 (${twBlue500.hex}) scores ${twBlue500.white.label}, under 4.5:1. blue-600 (${twBlue600.hex}) scores ${twBlue600.white.label}${
      twBlue600.white.ratio >= 4.5 ? ' and passes' : ''
    }, which is why many design systems use the 600 step for solid buttons.`,
  },
  {
    question: 'Are Material UI default colors accessible?',
    answer: `The primary blue (${muiPrimary.hex}) scores ${muiPrimary.white.label} with white text. ${
      RESULTS[2].rows.filter((r) => r.white.ratio >= 4.5).length
    } of the ${RESULTS[2].rows.length} default palette colours pass AA with white text; the table shows which ones need dark text or a darker shade instead.`,
  },
  {
    question: 'Should I use black or white text on yellow and amber buttons?',
    answer:
      'Black, or a very dark grey. Yellow and amber are so light that white text cannot reach even the 3:1 large-text minimum on them, while black text scores well above 7:1.',
  },
  {
    question: 'How do you make a button color pass without changing the brand?',
    answer:
      'Keep the hue and darken it a little. The "Fix for white text" column gives the smallest amount of black that gets each colour to 4.5:1. Use the original colour for large illustrations and borders, and the darker shade for the button fill behind the label.',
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

function names(list) {
  const n = list.map((r) => `${r.framework} ${r.name}`);
  if (n.length <= 1) return n.join('');
  return `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`;
}

const H2 = 'text-2xl font-bold text-gray-900 dark:text-white mb-4';
const P = 'text-gray-700 dark:text-gray-300 leading-relaxed mb-4';
const STRONG = 'text-gray-900 dark:text-white';

export default function UiFrameworkButtonContrastPage() {
  return (
    <article className="min-h-screen bg-white dark:bg-gray-900">
      <BlogArticleSchema schema={articleSchema} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-3">
        <div className="max-w-4xl mx-auto">
          <BlogBreadcrumbs postTitle={TITLE} slug={SLUG} />
        </div>
      </div>

      <section className="bg-gradient-to-br from-blue-800 via-indigo-700 to-violet-700 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog" className="inline-flex items-center text-blue-100 hover:text-white mb-6 transition-colors text-sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Blog
            </Link>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight">{TITLE}</h1>
            <AuthorByline variant="block" className="text-white/90" />
            <p className="text-lg md:text-xl font-medium text-blue-50/95 leading-relaxed border-l-4 border-amber-300 bg-white/10 pl-5 pr-4 py-4 rounded-r-xl">
              Only {whitePass.length} of the {ALL.length} default button colours we tested reach WCAG AA (4.5:1) with
              white text. {whiteLargeOnly.length} more pass only for large or bold labels, and {blackOnly.length} are
              too light for white text at any size.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="max-w-4xl mx-auto">
          <section className="mb-10">
            <h2 className={H2}>Why We Ran This Test</h2>
            <p className={P}>
              Most teams never choose a button colour from scratch. They start with whatever their framework ships:
              Bootstrap&apos;s blue, Tailwind&apos;s blue-500 or blue-600, Material UI&apos;s primary. Those defaults
              look fine on a demo page, so it is easy to assume they are accessible. Some are. Some are not, and a few
              miss by a fraction that nobody notices until an accessibility audit.
            </p>
            <p className={P}>
              We took {ALL.length} solid-button colours from three of the most used UI frameworks and scored white
              and black label text on each with the WCAG 2.x contrast formula, the same code that runs our{' '}
              <InlineTagLink href="/tools/contrast-checker">contrast checker</InlineTagLink>. Where white text fails, we
              worked out the smallest amount of darkening that fixes it.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>The Short Version</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300 leading-relaxed">
              {perFramework.map((f) => (
                <li key={f.name}>
                  <strong className={STRONG}>{f.name}:</strong> {f.pass} of {f.total} colours pass AA with white text.
                </li>
              ))}
              {closest ? (
                <li>
                  The nearest miss is <strong className={STRONG}>{closest.framework} {closest.name}</strong> (
                  {closest.hex}) at {closest.white.label}: fine for big bold buttons, not for normal 14–16px labels.
                </li>
              ) : null}
              <li>
                The weakest pairing is white on <strong className={STRONG}>{worstWhite.framework} {worstWhite.name}</strong>{' '}
                ({worstWhite.hex}) at {worstWhite.white.label}. Black text scores {worstWhite.black.label} on the same
                colour.
              </li>
            </ul>
          </section>

          {RESULTS.map((framework) => (
            <section key={framework.key} className="mb-10">
              <h2 className={H2}>{framework.name} Button Colors</h2>
              <p className={P}>{framework.note}</p>
              <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                        <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">Button</th>
                        <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">Colour</th>
                        <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">White text</th>
                        <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">Black text</th>
                        <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">Fix for white text</th>
                      </tr>
                    </thead>
                    <tbody>
                      {framework.rows.map((row) => (
                        <tr key={row.hex} className="border-b border-gray-100 dark:border-gray-800 last:border-0 align-top">
                          <td className="px-3 sm:px-4 py-3">
                            <span
                              className="inline-flex h-9 items-center rounded-md px-3 text-sm font-semibold"
                              style={{ backgroundColor: row.hex, color: row.white.ratio >= 4.5 || row.white.ratio >= row.black.ratio ? '#FFFFFF' : '#000000' }}
                            >
                              Button
                            </span>
                          </td>
                          <td className="px-3 sm:px-4 py-3">
                            <div className="font-medium text-gray-900 dark:text-white">{row.name}</div>
                            <div className="text-gray-600 dark:text-gray-400"><CopyableHex hex={row.hex} /></div>
                          </td>
                          <td className="px-3 sm:px-4 py-3"><Score score={row.white} /></td>
                          <td className="px-3 sm:px-4 py-3"><Score score={row.black} /></td>
                          <td className="px-3 sm:px-4 py-3 text-gray-700 dark:text-gray-300">
                            {row.fix ? (
                              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                                <span className="inline-block h-5 w-5 rounded border border-black/10" style={{ backgroundColor: row.fix.hex }} aria-hidden />
                                <span className="font-mono">{row.fix.hex}</span>
                                <span className="text-xs text-gray-500 dark:text-gray-400">({row.fix.percent}% darker, {row.fix.score.label})</span>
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
          ))}

          <section className="mb-10">
            <h2 className={H2}>What the Numbers Tell You</h2>
            <p className={P}>
              <strong className={STRONG}>Mid-tone blues and greens are the trap.</strong> They look strong enough for
              white text, and on a bright monitor they read fine, but the formula weights green light heavily, so
              colours like {names(whiteLargeOnly.slice(0, 3))} land between 3:1 and 4.5:1. They pass for large text,
              which is why they survive design reviews, and fail for the 14–16px labels most buttons actually use.
            </p>
            <p className={P}>
              <strong className={STRONG}>Several passes have almost no margin.</strong>{' '}
              {names(thinPasses)} clear 4.5:1 by less than a tenth. That is a pass, but a hover state that is even
              slightly lighter, or a semi-transparent disabled style, will drop below the line.
            </p>
            <p className={P}>
              <strong className={STRONG}>Yellow, amber, cyan and light orange need dark text.</strong> On{' '}
              {names(blackOnly.slice(0, 4))}, white text cannot reach even the 3:1 large-text minimum. Bootstrap handles
              this for its own buttons by picking dark text automatically when white would be unreadable. If you copy
              the colour into your own components, you have to make that choice yourself.
            </p>
            {biggestFix ? (
              <p className={P}>
                <strong className={STRONG}>The fix is usually small.</strong> Most colours that fail need only a few
                percent of black to pass. The biggest change in this set is {biggestFix.framework} {biggestFix.name},
                which needs {biggestFix.fix.percent}% ({biggestFix.hex} to {biggestFix.fix.hex}). For colours that light,
                switching to dark text is usually the better option than darkening the brand colour that far.
              </p>
            ) : null}
          </section>

          <section className="mb-10">
            <h2 className={H2}>How to Use This in Your Project</h2>
            <ol className="list-decimal pl-6 space-y-3 text-gray-700 dark:text-gray-300 leading-relaxed">
              <li>
                <strong className={STRONG}>Find your button colour in the tables.</strong> If it says AA or AAA under
                &ldquo;White text&rdquo;, you are done for the default state.
              </li>
              <li>
                <strong className={STRONG}>If it fails, choose one of two fixes.</strong> Darken the fill to the value in
                the last column, or switch the label to black. Darkening keeps white text and is closest to most brand
                guidelines; dark text keeps the brand colour exact.
              </li>
              <li>
                <strong className={STRONG}>Check the other states too.</strong> Hover, focus and disabled shades are
                usually lighter or more transparent, so a colour that passes at 4.6:1 often fails on hover. Run each
                state through the <InlineTagLink href="/tools/contrast-checker">contrast checker</InlineTagLink>, or
                build a full ramp with the{' '}
                <InlineTagLink href="/tools/tint-shade-generator">tint and shade generator</InlineTagLink>.
              </li>
              <li>
                <strong className={STRONG}>Remember the focus ring.</strong> WCAG also asks for 3:1 between the focus
                indicator and the background around it. Our guide to{' '}
                <InlineTagLink href="/blog/wcag-accessible-buttons-and-links">accessible buttons and links</InlineTagLink>{' '}
                covers focus, hover and link colours in detail.
              </li>
            </ol>
          </section>

          <section className="mb-10">
            <h2 className={H2}>How We Tested</h2>
            <p className={P}>
              Colours were copied from each framework&apos;s own documentation on 6 December 2026: Bootstrap 5.3&apos;s
              colour variables, the Tailwind CSS v3 palette, and Material UI&apos;s default light palette. Tailwind v4
              defines its palette in OKLCH, so its nearest hex values differ slightly from the v3 numbers here.
            </p>
            <p className={P}>
              Each colour was scored against pure white (#FFFFFF) and pure black (#000000) text using WCAG 2.x relative
              luminance. Ratios are cut, not rounded, to two decimals, so a colour shown as 4.49:1 really is under the
              line. The &ldquo;fix&rdquo; column mixes the colour with black in 1% steps, the same way our{' '}
              <InlineTagLink href="/tools/tint-shade-generator">tint and shade generator</InlineTagLink> makes shades,
              and reports the first step where white text reaches 4.5:1. Framework button components may adjust the
              label colour themselves; this test scores the raw colour so you know what happens when you reuse it
              anywhere else.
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
            Related: <InlineTagLink href="/blog/accessibility-color-contrast-checker">WCAG contrast rules explained</InlineTagLink>,{' '}
            <InlineTagLink href="/blog/60-30-10-color-rule">the 60-30-10 color rule</InlineTagLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
