import Link from 'next/link';
import InlineTagLink from '../../components/InlineTagLink';
import BlogArticleSchema from '../components/BlogArticleSchema';
import BlogBreadcrumbs from '../components/BlogBreadcrumbs';
import AuthorByline from '../components/AuthorByline';
import { buildPageMetadata } from '../../../lib/buildPageMetadata';
import { getBlogArticleSchema, getBlogArticleDatePublished } from '../../../lib/getBlogArticleSchema';
import { contrastBetween } from '../../../lib/textContrast';

const SLUG = 'accessible-gray-text-color';
const TITLE = 'The Lightest Gray Text That Passes WCAG: Exact Hex Values for 21 Backgrounds';
const DESCRIPTION =
  'On white, #767676 is the lightest gray that passes WCAG AA. We worked out the lightest passing gray for 21 light and dark backgrounds, then tested Tailwind and Bootstrap grays to show which common pairings quietly fail.';

export const metadata = buildPageMetadata({
  path: `/blog/${SLUG}`,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'lightest gray that passes wcag',
    'accessible gray text color',
    '#767676 contrast',
    'gray text on white background contrast',
    'text-gray-500 contrast',
    'bootstrap text-secondary contrast',
    'Theme & Color',
  ],
  openGraphType: 'article',
  openGraph: {
    publishedTime: '2026-12-15T00:00:00.000Z',
    modifiedTime: '2026-12-15T00:00:00.000Z',
  },
});

const articleSchema = getBlogArticleSchema(TITLE, DESCRIPTION, SLUG, getBlogArticleDatePublished(SLUG));

/* ---------- Maths (all scores use the same WCAG 2.x code as the contrast checker) ---------- */

const grayHex = (v) => `#${v.toString(16).padStart(2, '0').repeat(3).toUpperCase()}`;

/** Lightest neutral gray (on a light background) or darkest (on a dark one) that reaches `target`. */
function limitGray(bg, target, dark) {
  if (dark) {
    for (let v = 0; v <= 255; v += 1) {
      const score = contrastBetween(grayHex(v), bg);
      if (score.ratio >= target) return { hex: grayHex(v), score };
    }
  } else {
    for (let v = 255; v >= 0; v -= 1) {
      const score = contrastBetween(grayHex(v), bg);
      if (score.ratio >= target) return { hex: grayHex(v), score };
    }
  }
  return null;
}

/** A semi-transparent text colour as the screen shows it: blended onto its background. */
function blend(fg, alpha, bg) {
  const ch = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const f = ch(fg);
  const b = ch(bg);
  return `#${f
    .map((c, i) => Math.round(c * alpha + b[i] * (1 - alpha)).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`;
}

const LIGHT_BGS = [
  { hex: '#FFFFFF', name: 'White' },
  { hex: '#FAFAFA', name: 'Tailwind neutral-50 / zinc-50, Material grey 50' },
  { hex: '#F9FAFB', name: 'Tailwind gray-50' },
  { hex: '#F8FAFC', name: 'Tailwind slate-50' },
  { hex: '#F8F9FA', name: 'Bootstrap .bg-light' },
  { hex: '#F5F5F5', name: 'Tailwind neutral-100, Material grey 100' },
  { hex: '#F3F4F6', name: 'Tailwind gray-100' },
  { hex: '#F1F5F9', name: 'Tailwind slate-100' },
  { hex: '#EEEEEE', name: 'Material grey 200' },
  { hex: '#E5E7EB', name: 'Tailwind gray-200' },
].map((bg) => ({
  ...bg,
  large: limitGray(bg.hex, 3, false),
  aa: limitGray(bg.hex, 4.5, false),
  aaa: limitGray(bg.hex, 7, false),
}));

const DARK_BGS = [
  { hex: '#000000', name: 'Black' },
  { hex: '#0A0A0A', name: 'Tailwind neutral-950' },
  { hex: '#121212', name: 'Material dark theme surface' },
  { hex: '#101828', name: 'Tailwind gray-900' },
  { hex: '#0F172B', name: 'Tailwind slate-900' },
  { hex: '#18181B', name: 'Tailwind zinc-900' },
  { hex: '#171717', name: 'Tailwind neutral-900' },
  { hex: '#1E1E1E', name: 'VS Code Dark+ editor' },
  { hex: '#1E2939', name: 'Tailwind gray-800' },
  { hex: '#212529', name: 'Bootstrap 5.3 dark mode page' },
  { hex: '#27272A', name: 'Tailwind zinc-800' },
].map((bg) => ({
  ...bg,
  large: limitGray(bg.hex, 3, true),
  aa: limitGray(bg.hex, 4.5, true),
  aaa: limitGray(bg.hex, 7, true),
}));

const WHITE = LIGHT_BGS[0];
const DARK = DARK_BGS.find((b) => b.hex === '#121212');
const BLACK = DARK_BGS[0];
const ONE_LIGHTER = contrastBetween('#777777', '#FFFFFF');
const ON_BLACK_767676 = contrastBetween('#767676', '#000000');
/* Neutral grays that pass AA on both pure white and pure black. */
const BOTH_WAYS = Array.from({ length: 256 }, (_, v) => grayHex(v)).filter(
  (h) => contrastBetween(h, '#FFFFFF').ratio >= 4.5 && contrastBetween(h, '#000000').ratio >= 4.5
);
const lightAAValues = LIGHT_BGS.map((b) => b.aa.hex);
const darkest = LIGHT_BGS[LIGHT_BGS.length - 1];

/* Tailwind CSS v4 default grays, converted from the OKLCH values in tailwindcss 4.3.5 to sRGB hex. */
const TAILWIND = {
  slate: { 50: '#F8FAFC', 100: '#F1F5F9', 400: '#90A1B9', 500: '#62748E', 600: '#45556C', 900: '#0F172B', 950: '#020618' },
  gray: { 50: '#F9FAFB', 100: '#F3F4F6', 400: '#99A1AF', 500: '#6A7282', 600: '#4A5565', 900: '#101828', 950: '#030712' },
  zinc: { 50: '#FAFAFA', 100: '#F4F4F5', 400: '#9F9FA9', 500: '#71717B', 600: '#52525C', 900: '#18181B', 950: '#09090B' },
  neutral: { 50: '#FAFAFA', 100: '#F5F5F5', 400: '#A1A1A1', 500: '#737373', 600: '#525252', 900: '#171717', 950: '#0A0A0A' },
  stone: { 50: '#FAFAF9', 100: '#F5F5F4', 400: '#A6A09B', 500: '#79716B', 600: '#57534D', 900: '#1C1917', 950: '#0C0A09' },
};
const TW_ROWS = Object.entries(TAILWIND).map(([family, c]) => ({
  family,
  c,
  w500: contrastBetween(c[500], '#FFFFFF'),
  s50: contrastBetween(c[500], c[50]),
  s100: contrastBetween(c[500], c[100]),
  s600on100: contrastBetween(c[600], c[100]),
  s400w: contrastBetween(c[400], '#FFFFFF'),
  d400: contrastBetween(c[400], c[900]),
  d500: contrastBetween(c[500], c[900]),
}));
const twRange = (key) => {
  const r = TW_ROWS.map((row) => row[key]).sort((a, b) => a.ratio - b.ratio);
  return `${r[0].label} to ${r[r.length - 1].label}`;
};
const twGray = TW_ROWS.find((r) => r.family === 'gray');

/* Bootstrap 5.3.9: .text-secondary is $gray-600; .text-body-secondary is the body colour at 75% opacity. */
const BS_LIGHT_BODY = '#FFFFFF';
const BS_LIGHT_PANEL = '#F8F9FA';
const BS_DARK_BODY = '#212529';
const BS_ROWS = [
  {
    cls: '.text-secondary',
    note: '#6C757D in both themes',
    light: contrastBetween('#6C757D', BS_LIGHT_BODY),
    panel: contrastBetween('#6C757D', BS_LIGHT_PANEL),
    dark: contrastBetween('#6C757D', BS_DARK_BODY),
  },
  {
    cls: '.text-body-secondary',
    note: 'body text colour at 75% opacity',
    light: contrastBetween(blend('#212529', 0.75, BS_LIGHT_BODY), BS_LIGHT_BODY),
    panel: contrastBetween(blend('#212529', 0.75, BS_LIGHT_PANEL), BS_LIGHT_PANEL),
    dark: contrastBetween(blend('#DEE2E6', 0.75, BS_DARK_BODY), BS_DARK_BODY),
  },
];
const bsSecondary = BS_ROWS[0];
const bsBodySecondary = BS_ROWS[1];

/* Material Design text emphasis levels: 87% (high), 60% (medium), 38% (disabled). */
const EMPHASIS = [
  { level: 'High emphasis', alpha: 0.87 },
  { level: 'Medium emphasis', alpha: 0.6 },
  { level: 'Disabled', alpha: 0.38 },
].map((e) => {
  const light = blend('#000000', e.alpha, '#FFFFFF');
  const dark = blend('#FFFFFF', e.alpha, '#121212');
  return {
    ...e,
    light: { hex: light, score: contrastBetween(light, '#FFFFFF') },
    dark: { hex: dark, score: contrastBetween(dark, '#121212') },
  };
});

const BORDER_400 = contrastBetween(TAILWIND.gray[400], '#FFFFFF');
const BORDER_LIGHT = contrastBetween('#D1D5DC', '#FFFFFF');

const FAQ = [
  {
    question: 'What is the lightest gray text that passes WCAG AA on white?',
    answer: `${WHITE.aa.hex}, which scores ${WHITE.aa.score.label} on #FFFFFF. One step lighter, #777777, drops to ${ONE_LIGHTER.label} and fails. For large text (24px, or 18.66px bold) you can go as light as ${WHITE.large.hex} (${WHITE.large.score.label}); for the stricter AAA level, use ${WHITE.aaa.hex} (${WHITE.aaa.score.label}) or darker.`,
  },
  {
    question: 'Is Tailwind text-gray-500 accessible?',
    answer: `On white and on gray-50, yes: gray-500 (${TAILWIND.gray[500]}) scores ${twGray.w500.label} and ${twGray.s50.label}. On a gray-100 card it drops to ${twGray.s100.label}, under the 4.5:1 AA needs for normal text. Use gray-600 there instead (${twGray.s600on100.label}). The same pattern holds for slate, zinc, neutral and stone.`,
  },
  {
    question: 'What gray text color can I use on a dark #121212 background?',
    answer: `The darkest neutral gray that still passes AA on #121212 is ${DARK.aa.hex} (${DARK.aa.score.label}). That is the floor, not a target: for secondary text that is comfortable to read, ${DARK.aaa.hex} (${DARK.aaa.score.label}, AAA) or lighter works better.`,
  },
  {
    question: 'Is there a gray that passes on both a white and a black background?',
    answer: `Yes, but only ${BOTH_WAYS.length === 2 ? 'two' : BOTH_WAYS.length}: ${BOTH_WAYS.join(' and ')}. #767676 scores ${WHITE.aa.score.label} on white and ${ON_BLACK_767676.label} on black. On any real dark-mode surface (which is lighter than pure black), it fails, so dark themes still need their own lighter gray.`,
  },
  {
    question: 'Do placeholder text and disabled buttons need to pass contrast?',
    answer:
      'Disabled controls do not: WCAG 1.4.3 exempts text in inactive interface components. Placeholder text is still text, so if it gives information the user needs, it should reach 4.5:1 like any other text. The safest pattern is a real label above the field and a placeholder that only shows an example.',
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

/* ---------- Small presentational pieces ---------- */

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
      className="inline-flex h-8 w-12 shrink-0 items-center justify-center rounded-md border border-gray-200 dark:border-gray-700 text-base font-semibold"
      style={{ backgroundColor: on, color: hex }}
      aria-hidden
    >
      Aa
    </span>
  );
}

function Limit({ result, on }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <Sample hex={result.hex} on={on} />
      <span>
        <span className="block font-mono text-gray-900 dark:text-white">{result.hex}</span>
        <span className="block font-mono text-xs text-gray-500 dark:text-gray-400">{result.score.label}</span>
      </span>
    </span>
  );
}

function Swatch({ hex }) {
  return <span className="inline-block h-5 w-5 shrink-0 rounded border border-black/15 dark:border-white/20" style={{ backgroundColor: hex }} aria-hidden />;
}

function LimitTable({ rows, dark }) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
              <th scope="col" className={TH}>Background</th>
              <th scope="col" className={TH}>Large text (3:1)</th>
              <th scope="col" className={TH}>AA body text (4.5:1)</th>
              <th scope="col" className={TH}>AAA (7:1)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((bg) => (
              <tr key={bg.hex} className="border-b border-gray-100 dark:border-gray-800 last:border-0 align-middle">
                <td className={TD}>
                  <span className="flex items-center gap-2">
                    <Swatch hex={bg.hex} />
                    <span>
                      <span className="block font-mono text-gray-900 dark:text-white">{bg.hex}</span>
                      <span className="block text-xs text-gray-500 dark:text-gray-400">{bg.name}</span>
                    </span>
                  </span>
                </td>
                <td className={TD}><Limit result={bg.large} on={bg.hex} /></td>
                <td className={TD}><Limit result={bg.aa} on={bg.hex} /></td>
                <td className={TD}><Limit result={bg.aaa} on={bg.hex} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="px-4 py-2.5 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
        {dark
          ? 'Each value is the darkest neutral gray that reaches the level. Anything lighter passes too.'
          : 'Each value is the lightest neutral gray that reaches the level. Anything darker passes too.'}
      </p>
    </div>
  );
}

const H2 = 'text-2xl font-bold text-gray-900 dark:text-white mb-4';
const H3 = 'text-lg font-semibold text-gray-900 dark:text-white mb-3';
const P = 'text-gray-700 dark:text-gray-300 leading-relaxed mb-4';
const STRONG = 'text-gray-900 dark:text-white';
const TH = 'px-3 sm:px-4 py-2.5 font-semibold';
const TD = 'px-3 sm:px-4 py-2.5';

export default function AccessibleGrayTextPage() {
  return (
    <article className="min-h-screen bg-white dark:bg-gray-900">
      <BlogArticleSchema schema={articleSchema} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-3">
        <div className="max-w-4xl mx-auto">
          <BlogBreadcrumbs postTitle={TITLE} slug={SLUG} />
        </div>
      </div>

      <section className="bg-gradient-to-br from-gray-950 via-slate-800 to-gray-600 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog" className="inline-flex items-center text-gray-200 hover:text-white mb-6 transition-colors text-sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Blog
            </Link>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight">{TITLE}</h1>
            <AuthorByline variant="block" className="text-white/90" />
            <p className="text-lg md:text-xl font-medium text-gray-50 leading-relaxed border-l-4 border-gray-300 bg-white/10 pl-5 pr-4 py-4 rounded-r-xl">
              On a white page, <code className="font-mono">{WHITE.aa.hex}</code> is the lightest gray you can use for
              body text: it scores {WHITE.aa.score.label}. One step lighter, <code className="font-mono">#777777</code>,
              drops to {ONE_LIGHTER.label} and fails WCAG AA. Every other background moves that line.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="max-w-4xl mx-auto">
          <section className="mb-10">
            <h2 className={H2}>Why Gray Text Fails So Often</h2>
            <p className={P}>
              Gray is the colour of secondary text: captions, timestamps, helper text under form fields, metadata on
              cards, footer links. It is meant to be quieter than body text, and that is exactly why it goes wrong.
              Designers pick a gray that looks calm on a bright, high-quality monitor, the gray ends up on a slightly
              tinted card instead of pure white, and the text falls below the contrast that WCAG asks for.
            </p>
            <p className={P}>
              We worked out the exact limit for {LIGHT_BGS.length + DARK_BGS.length} common backgrounds: plain white
              and black, the light and dark grays that Tailwind CSS, Bootstrap and Material Design use for cards and
              pages, and a few dark-mode surfaces. For each one you get the lightest (or, on dark backgrounds, the
              darkest) neutral gray that still passes. Every score comes from the WCAG 2.x contrast formula, the same
              code that powers our <InlineTagLink href="/tools/contrast-checker">contrast checker</InlineTagLink>.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>The Short Answer for White</h2>
            <div className="grid gap-4 sm:grid-cols-3 mb-4">
              {[
                { label: 'Large text only', need: '3:1', r: WHITE.large },
                { label: 'Body text (AA)', need: '4.5:1', r: WHITE.aa },
                { label: 'Enhanced (AAA)', need: '7:1', r: WHITE.aaa },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 bg-white">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">{item.label} · {item.need}</p>
                  <p className="mt-2 text-2xl font-bold font-mono" style={{ color: item.r.hex }}>
                    {item.r.hex}
                  </p>
                  <p className="text-sm text-gray-700">
                    Lightest passing gray, {item.r.score.label}
                  </p>
                </div>
              ))}
            </div>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300 leading-relaxed">
              <li>
                <strong className={STRONG}>{WHITE.aa.hex} is the one to remember.</strong> It is the lightest neutral
                gray that clears 4.5:1 on white, the level WCAG AA requires for normal-size text.
              </li>
              <li>
                <strong className={STRONG}>Large text gets more room.</strong> Text that is at least 24px, or 18.66px
                (14pt) and bold, only needs 3:1, so {WHITE.large.hex} is enough for a big heading. It is not enough for
                a caption.
              </li>
              <li>
                <strong className={STRONG}>Tinted backgrounds pull the limit darker.</strong> On a light gray card the
                lightest passing gray moves from {WHITE.aa.hex} down to as dark as {darkest.aa.hex}. The tables below
                show exactly where.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className={H2}>Light Backgrounds: The Lightest Gray That Passes</h2>
            <p className={P}>
              The darker the background, the darker your gray text has to be. Across these {LIGHT_BGS.length} light
              backgrounds the lightest AA gray ranges from {lightAAValues[0]} on white to {darkest.aa.hex} on{' '}
              {darkest.name.replace('Tailwind ', '')} ({darkest.hex}). A gray chosen on a white artboard and then used on
              a light card is the most common way secondary text ends up failing.
            </p>
            <LimitTable rows={LIGHT_BGS} dark={false} />
          </section>

          <section className="mb-10">
            <h2 className={H2}>Dark Backgrounds: The Darkest Gray That Passes</h2>
            <p className={P}>
              In dark mode the rule flips. The limit is the darkest gray you can use before the text sinks into the
              background. On Material&apos;s {DARK.hex} surface that is {DARK.aa.hex} for body text; on pure black it
              is {BLACK.aa.hex}. Most dark themes use a surface a little lighter than black, so their limits sit
              higher still.
            </p>
            <LimitTable rows={DARK_BGS} dark />
            <p className={`${P} mt-4`}>
              Treat these values as the floor. Dark-mode secondary text that only just passes tends to look muddy, and
              thin or small fonts on dark backgrounds lose more legibility than the formula suggests. Aim for the AAA
              column, or lighter, for anything people need to read. Our{' '}
              <InlineTagLink href="/blog/accessible-dark-mode-color-palette">accessible dark mode palette guide</InlineTagLink>{' '}
              covers surface and text colours together.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>The Gray That Works on Black and on White</h2>
            <p className={P}>
              Only {BOTH_WAYS.length === 2 ? 'two' : BOTH_WAYS.length} neutral grays pass AA on both pure white and
              pure black: {BOTH_WAYS.join(' and ')}. #767676 scores {WHITE.aa.score.label} on white and{' '}
              {ON_BLACK_767676.label} on black, which is why it is often quoted as the &ldquo;universal&rdquo;
              accessible gray.
            </p>
            <p className={P}>
              It is less useful than it sounds. Real dark themes rarely use pure black: on {DARK.hex} the same gray
              scores {contrastBetween('#767676', DARK.hex).label}, and on the dark grays in the table above it does
              worse. Treat #767676 as the limit for light themes, and give dark themes their own lighter gray.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>Tailwind CSS: gray-500 Passes on White, Not on gray-100</h2>
            <p className={P}>
              The 500 step of every Tailwind gray family passes AA on white ({twRange('w500')}) and, just, on its own 50
              step ({twRange('s50')}). Put the same text on the 100 step, a very common card or table-row colour, and
              it fails everywhere ({twRange('s100')}). In dark mode, the 400 step passes on the 900 background (
              {twRange('d400')}) while 500 fails ({twRange('d500')}).
            </p>
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                      <th scope="col" className={TH}>Family</th>
                      <th scope="col" className={TH}>500 on white</th>
                      <th scope="col" className={TH}>500 on 50</th>
                      <th scope="col" className={TH}>500 on 100</th>
                      <th scope="col" className={TH}>600 on 100</th>
                      <th scope="col" className={TH}>400 on 900</th>
                      <th scope="col" className={TH}>500 on 900</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TW_ROWS.map((row) => (
                      <tr key={row.family} className="border-b border-gray-100 dark:border-gray-800 last:border-0">
                        <td className={`${TD} font-mono text-gray-900 dark:text-white`}>
                          <span className="flex items-center gap-2">
                            <Swatch hex={row.c[500]} />
                            {row.family}
                          </span>
                        </td>
                        <td className={TD}><Score score={row.w500} /></td>
                        <td className={TD}><Score score={row.s50} /></td>
                        <td className={TD}><Score score={row.s100} /></td>
                        <td className={TD}><Score score={row.s600on100} /></td>
                        <td className={TD}><Score score={row.d400} /></td>
                        <td className={TD}><Score score={row.d500} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="px-4 py-2.5 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
                Tailwind CSS v4 default palette. The older v3 hex values differ slightly, but every AA pass and fail in
                this table is the same in v3.
              </p>
            </div>
            <p className={`${P} mt-4`}>
              A simple rule covers most layouts: <strong className={STRONG}>500 on white or 50, 600 on 100 and 200</strong>{' '}
              in light mode, and <strong className={STRONG}>400 or lighter on 800, 900 and 950</strong> in dark mode. The
              400 step never works as text on white ({twRange('s400w')}).
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>Bootstrap: .text-secondary vs .text-body-secondary</h2>
            <p className={P}>
              Bootstrap 5.3 has two classes that look like &ldquo;muted text&rdquo; and they behave very differently.
              <code className="font-mono"> .text-secondary</code> uses the fixed theme colour #6C757D in both light and
              dark mode. <code className="font-mono">.text-body-secondary</code>, which replaced the deprecated{' '}
              <code className="font-mono">.text-muted</code>, uses the body text colour at 75% opacity, so it adapts to
              its background.
            </p>
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                      <th scope="col" className={TH}>Class</th>
                      <th scope="col" className={TH}>On white page</th>
                      <th scope="col" className={TH}>On .bg-light</th>
                      <th scope="col" className={TH}>Dark mode page</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BS_ROWS.map((row) => (
                      <tr key={row.cls} className="border-b border-gray-100 dark:border-gray-800 last:border-0">
                        <td className={TD}>
                          <span className="block font-mono text-gray-900 dark:text-white">{row.cls}</span>
                          <span className="block text-xs text-gray-500 dark:text-gray-400">{row.note}</span>
                        </td>
                        <td className={TD}><Score score={row.light} /></td>
                        <td className={TD}><Score score={row.panel} /></td>
                        <td className={TD}><Score score={row.dark} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className={`${P} mt-4`}>
              <code className="font-mono">.text-secondary</code> passes on a white page ({bsSecondary.light.label}),
              slips under 4.5:1 on a <code className="font-mono">.bg-light</code> panel ({bsSecondary.panel.label}) and
              fails clearly in dark mode ({bsSecondary.dark.label}). For secondary text, use{' '}
              <code className="font-mono">.text-body-secondary</code>: it scores {bsBodySecondary.panel.label} or better
              in every case here.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>Opacity-Based Gray: What 87%, 60% and 38% Really Produce</h2>
            <p className={P}>
              Material Design and many design systems build gray text from black or white at a set opacity instead of a
              fixed hex value. What the reader sees is that colour blended onto the background, so we blended it and
              scored the result.
            </p>
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                      <th scope="col" className={TH}>Level</th>
                      <th scope="col" className={TH}>Black text on white</th>
                      <th scope="col" className={TH}>White text on #121212</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EMPHASIS.map((e) => (
                      <tr key={e.level} className="border-b border-gray-100 dark:border-gray-800 last:border-0">
                        <td className={TD}>
                          <span className="block font-medium text-gray-900 dark:text-white">{e.level}</span>
                          <span className="block font-mono text-xs text-gray-500 dark:text-gray-400">{Math.round(e.alpha * 100)}% opacity</span>
                        </td>
                        <td className={TD}>
                          <span className="flex items-center gap-2">
                            <Sample hex={e.light.hex} on="#FFFFFF" />
                            <span className="font-mono">{e.light.hex}</span>
                            <Score score={e.light.score} />
                          </span>
                        </td>
                        <td className={TD}>
                          <span className="flex items-center gap-2">
                            <Sample hex={e.dark.hex} on="#121212" />
                            <span className="font-mono">{e.dark.hex}</span>
                            <Score score={e.dark.score} />
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className={`${P} mt-4`}>
              High and medium emphasis pass comfortably on both backgrounds. The 38% level falls below 4.5:1 on both,
              which is acceptable only because it is meant for disabled controls, and WCAG exempts inactive components. Do not
              reuse the disabled opacity for hints, captions or placeholder text that people need to read.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>Borders, Icons and Placeholder Text</h2>
            <h3 className={H3}>Borders and icons need 3:1</h3>
            <p className={P}>
              WCAG 1.4.11 asks for 3:1 on the parts of a control that people need to see to use it, such as the
              outline of a text field when that outline is the only thing showing where the field is, or an icon-only
              button. On white the lightest gray that reaches 3:1 is {WHITE.large.hex}. A typical light border such as
              Tailwind&apos;s gray-300 (#D1D5DC) scores only {BORDER_LIGHT.label}, and even gray-400 (
              {TAILWIND.gray[400]}) reaches just {BORDER_400.label}. Light borders are fine for decoration or when the
              field also has a fill colour or a visible label, but not as the only boundary of an input.
            </p>
            <h3 className={H3}>Placeholder text is still text</h3>
            <p className={P}>
              Placeholder text is often styled as light as a border. If it carries information, such as the format a
              date should be typed in, it needs 4.5:1 like any other text. Put the instruction in a real label or hint
              line instead, and keep the placeholder as an example that can safely disappear when the user starts
              typing.
            </p>
            <h3 className={H3}>Disabled text is exempt</h3>
            <p className={P}>
              Text inside a disabled button or field does not have to meet any contrast ratio. Make sure the disabled
              state is not the only way the page explains why an action is unavailable.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={H2}>How to Use This</h2>
            <ol className="list-decimal pl-6 space-y-3 text-gray-700 dark:text-gray-300 leading-relaxed">
              <li>
                <strong className={STRONG}>Find your real background in the tables.</strong> Use the background the
                text actually sits on, such as the card, the table row or the sidebar, not the page behind it.
              </li>
              <li>
                <strong className={STRONG}>Treat the AA value as the lightest you may go,</strong> and step one or two
                shades darker for small or thin fonts.
              </li>
              <li>
                <strong className={STRONG}>Define secondary text per theme.</strong> No single gray works on both your
                light cards and a real dark-mode surface.
              </li>
              <li>
                <strong className={STRONG}>Check custom pairs in the{' '}
                <InlineTagLink href="/tools/contrast-checker">contrast checker</InlineTagLink>,</strong> and use the{' '}
                <InlineTagLink href="/tools/tint-shade-generator">tint and shade generator</InlineTagLink> to build a
                gray ramp around your own brand neutral.
              </li>
            </ol>
          </section>

          <section className="mb-10">
            <h2 className={H2}>How We Tested</h2>
            <p className={P}>
              Every gray from #000000 to #FFFFFF with equal red, green and blue values (256 in total) was scored against
              each background with the WCAG 2.x relative luminance formula. The tables show the first value that reaches
              3:1, 4.5:1 and 7:1. Ratios are cut, not rounded, to two decimals, so a value shown as 4.49:1 really fails.
            </p>
            <p className={P}>
              Tailwind colours are the default palette of Tailwind CSS v4 (version 4.3.5), converted from OKLCH to sRGB
              hex; all of these grays sit inside the sRGB range, so the conversion does not change them. Bootstrap
              values come from Bootstrap 5.3.9. Semi-transparent colours were blended onto their background before
              scoring, which is what the screen shows. Contrast is one part of readability: size, weight and the
              typeface matter too, so test real text on real screens before you ship.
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
            <InlineTagLink href="/blog/css-named-colors-contrast">all 148 CSS named colours tested for contrast</InlineTagLink>,{' '}
            <InlineTagLink href="/blog/ui-framework-button-color-contrast">Bootstrap, Tailwind and Material UI button colours tested</InlineTagLink>,{' '}
            <InlineTagLink href="/blog/charcoal-hex-code">charcoal hex code and shades</InlineTagLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
