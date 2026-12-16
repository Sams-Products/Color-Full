import InlineTagLink from '../../components/InlineTagLink';
import CopyCodeBlock from '../components/CopyCodeBlock';
import { generateTintShadeScale } from '../../../lib/tintShadeUtils';
import { generatePalettes } from '../../../lib/paletteHarmonies';
import { contrastBetween, textContrastOn } from '../../../lib/textContrast';

/**
 * A worked example computed at build time with the same maths as the site's tools:
 * the tint & shade generator (mix with white / black), the palette generator (HSL harmonies)
 * and the contrast checker (WCAG 2.x). Change BASE and every number below updates.
 */
const BASE = '#14B8A6';
const TEXT = '#111827';

const scale = generateTintShadeScale(BASE);
const baseOnWhite = contrastBetween(BASE, '#FFFFFF');
const darkTextOnBase = contrastBetween(TEXT, BASE);

/* Light surface: the 90% tint. */
const surface = scale.tints.find((t) => t.percent === 90);
const textOnSurface = contrastBetween(TEXT, surface.hex);
const baseOnSurface = contrastBetween(BASE, surface.hex);

/* Shades in 10% steps of black, scored with white text and as link text on the tinted surface. */
const shadeRows = scale.shades.slice(0, 5).map((s) => ({
  ...s,
  white: contrastBetween('#FFFFFF', s.hex),
  onSurface: contrastBetween(s.hex, surface.hex),
}));
/* First shade that carries white text at 4.5:1. */
const firstWhite = shadeRows.find((s) => s.white.ratio >= 4.5);
/* First shade that also stays at 4.5:1 as link text on the tinted surface: the final action colour. */
const action = shadeRows.find((s) => s.white.ratio >= 4.5 && s.onSurface.ratio >= 4.5);
const extraStep = action !== firstWhite;

/* Lightest neutral gray that still passes 4.5:1 on that surface, for secondary text. */
function lightestGrayOn(bg) {
  for (let v = 255; v >= 0; v -= 1) {
    const hex = `#${v.toString(16).padStart(2, '0').repeat(3).toUpperCase()}`;
    const score = contrastBetween(hex, bg);
    if (score.ratio >= 4.5) return { hex, score };
  }
  return null;
}
const muted = lightestGrayOn(surface.hex);

/* Accent: the complementary hue from the palette generator (third swatch of the complementary set). */
const accent = generatePalettes(BASE).complementary[2].toUpperCase();
const accentText = textContrastOn(accent).best;

const FINAL = [
  { role: 'Brand (logo, illustrations, large shapes)', hex: BASE },
  { role: 'Action (buttons with white text, links)', hex: action.hex },
  { role: 'Surface (section and card backgrounds)', hex: surface.hex },
  { role: 'Accent (badges, highlights)', hex: accent },
  { role: 'Text', hex: TEXT },
  { role: 'Secondary text on the surface', hex: muted.hex },
];

const CSS = `:root {
  --brand: ${BASE};
  --brand-action: ${action.hex};
  --surface: ${surface.hex};
  --accent: ${accent};
  --text: ${TEXT};
  --text-muted: ${muted.hex};
}`;

const P = 'mb-4 leading-relaxed';
const STRONG = 'text-gray-900 dark:text-white';

function Pill({ score }) {
  const pass = score.ratio >= 4.5;
  return (
    <span
      className={`ml-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${
        pass
          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
          : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200'
      }`}
    >
      {score.label} {pass ? 'passes' : 'fails'}
    </span>
  );
}

export default function WorkedExample() {
  return (
    <section className="mb-10 text-gray-600 dark:text-gray-400">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        Worked Example: From One Teal to a Full Brand Palette
      </h2>
      <p className={P}>
        Here is the process above applied to a real colour, with every number calculated by the same code as our{' '}
        <InlineTagLink href="/tools/tint-shade-generator">tint and shade generator</InlineTagLink>,{' '}
        <InlineTagLink href="/tools/palette-generator">palette generator</InlineTagLink> and{' '}
        <InlineTagLink href="/tools/contrast-checker">contrast checker</InlineTagLink>. The starting point is a bright
        teal, <span className="font-mono">{BASE}</span>, the kind of colour many brands pick because it looks fresh in a
        logo.
      </p>

      <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">1. Test the brand colour first</h3>
      <p className={P}>
        As text on white, {BASE} scores <Pill score={baseOnWhite} />. With white text on top, it scores the same, so
        it cannot be used for links or for a button with a white label. Dark text works on it (
        <span className="font-mono">{TEXT}</span> scores <Pill score={darkTextOnBase} />). That is a common result for
        bright brand colours: they are great for shapes and backgrounds, and poor as text.
      </p>

      <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">2. Darken it until white text passes</h3>
      <p className={P}>
        Mixing the teal with black in 10% steps gives a ramp of darker versions. The first step that carries white
        text at 4.5:1 is the first candidate for buttons and links:
      </p>
      <div className="mb-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
        {shadeRows.map((s) => (
          <div
            key={s.hex}
            className={`rounded-lg p-3 text-center text-sm font-semibold ${s === firstWhite ? 'ring-2 ring-offset-2 ring-gray-900 dark:ring-white dark:ring-offset-gray-900' : ''}`}
            style={{ backgroundColor: s.hex, color: '#FFFFFF' }}
          >
            <span className="block">{s.percent}% black</span>
            <span className="block font-mono text-xs">{s.hex}</span>
            <span className="block font-mono text-xs">{s.white.label}</span>
          </div>
        ))}
      </div>
      <p className={P}>
        <strong className={STRONG}>{firstWhite.percent}% black ({firstWhite.hex})</strong> is the first that passes,
        at {firstWhite.white.label}. It still reads as the same teal family, so the brand stays recognisable while
        buttons become readable.
      </p>

      <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">3. Lighten it for backgrounds</h3>
      <p className={P}>
        The 90% tint, <span className="font-mono">{surface.hex}</span>, makes a soft section background. Body text in{' '}
        {TEXT} scores <Pill score={textOnSurface} /> on it. The original bright teal scores only {baseOnSurface.label}{' '}
        on its own tint: fine for an icon or an illustration, not for text.
      </p>
      {extraStep ? (
        <p className={P}>
          Here the tint changes the earlier choice. As link text on the tinted section, {firstWhite.hex} scores{' '}
          <Pill score={firstWhite.onSurface} />, just under the line. One more step,{' '}
          <strong className={STRONG}>{action.percent}% black ({action.hex})</strong>, scores{' '}
          <Pill score={action.onSurface} /> on the tint and {action.white.label} with white text, so it works for links
          and buttons everywhere. This is why it pays to test every colour on every background it will sit on, not
          just on white.
        </p>
      ) : (
        <p className={P}>
          The action colour {action.hex} still scores <Pill score={action.onSurface} /> as link text on the tint, so
          links and buttons work on the tinted section too.
        </p>
      )}

      <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">4. Pick an accent and the neutrals</h3>
      <p className={P}>
        The complementary harmony from the palette generator gives <span className="font-mono">{accent}</span>, a deep
        crimson on the opposite side of the colour wheel, which stands out against teal. It needs{' '}
        {accentText.name.toLowerCase()} text on top (
        {accentText.label}). For secondary text on the teal surface, the lightest gray that still passes is{' '}
        <span className="font-mono">{muted.hex}</span> ({muted.score.label}); anything lighter fails. Our{' '}
        <InlineTagLink href="/blog/accessible-gray-text-color">accessible gray text guide</InlineTagLink> lists the same
        limit for 21 other backgrounds.
      </p>

      <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">The result</h3>
      <ul className="mb-4 grid gap-2 sm:grid-cols-2">
        {FINAL.map((c) => (
          <li key={c.role} className="flex items-center gap-3 rounded-lg border border-gray-200 dark:border-gray-700 p-2.5">
            <span className="h-9 w-9 shrink-0 rounded-md border border-black/10" style={{ backgroundColor: c.hex }} aria-hidden />
            <span>
              <span className="block font-mono text-sm text-gray-900 dark:text-white">{c.hex}</span>
              <span className="block text-xs text-gray-600 dark:text-gray-400">{c.role}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className={P}>
        Six colours, each with a job, and every text pairing checked. Notice that the brand colour itself is never used
        for text: it appears in the logo and large shapes, while a darker sibling does the work that needs contrast. The
        same values as CSS variables:
      </p>
      <CopyCodeBlock code={CSS} label="CSS variables" />
    </section>
  );
}
