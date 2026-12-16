import { contrastBetween } from '../../../lib/textContrast';
import { mixWithBlack } from '../../../lib/tintShadeUtils';
import { hexToRgb, rgbToHex } from '../../../lib/colorNameFinderUtils';

/** Darken `hex` with black in 5% steps (tint & shade generator maths) until it reaches 4.5:1 against `other`. */
function darkenToPass(hex, other) {
  const rgb = hexToRgb(hex);
  for (let pct = 5; pct <= 90; pct += 5) {
    const candidate = rgbToHex(mixWithBlack(rgb, pct)).toUpperCase();
    const score = contrastBetween(candidate, other);
    if (score.ratio >= 4.5) return { hex: candidate, pct, score };
  }
  return null;
}

/**
 * Contrast results for the pairings a palette suggests, computed at build time.
 * Each pair: { label, fg, bg, adjust: 'fg' | 'bg' } — `adjust` names the brand colour to darken if the pair fails.
 */
export default function PaletteChecks({ pairs }) {
  const rows = pairs.map((p) => {
    const score = contrastBetween(p.fg, p.bg);
    const fix =
      score.ratio >= 4.5 ? null : p.adjust === 'bg' ? darkenToPass(p.bg, p.fg) : darkenToPass(p.fg, p.bg);
    return { ...p, score, fix };
  });

  return (
    <div className="mb-8 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden not-prose">
      <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        Contrast check (WCAG AA needs 4.5:1 for normal text)
      </p>
      <ul className="divide-y divide-gray-100 dark:divide-gray-800">
        {rows.map((r) => (
          <li key={r.label} className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 text-sm">
            <span
              className="inline-flex h-8 min-w-[3rem] items-center justify-center rounded-md border border-black/10 px-2 font-semibold"
              style={{ backgroundColor: r.bg, color: r.fg }}
              aria-hidden
            >
              Aa
            </span>
            <span className="flex-1 min-w-[10rem] text-gray-800 dark:text-gray-200">{r.label}</span>
            <span
              className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${
                r.score.ratio >= 4.5
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
                  : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200'
              }`}
            >
              {r.score.label} {r.score.ratio >= 4.5 ? 'passes' : 'fails'}
            </span>
            {r.fix && (
              <span className="w-full sm:w-auto text-xs text-gray-600 dark:text-gray-400">
                Fix: darken {r.adjust === 'bg' ? 'the background' : 'the text colour'} {r.fix.pct}% to{' '}
                <span className="font-mono text-gray-900 dark:text-white">{r.fix.hex}</span> ({r.fix.score.label})
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
