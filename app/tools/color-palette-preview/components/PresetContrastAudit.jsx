import { getContrastRatio, pickReadableText } from '../lib/contrastUtils';
import { formatRatio, wcagLevel } from '../../../../lib/textContrast';

const BADGE = {
  AAA: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  AA: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  'AA large': 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200',
  Fail: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200',
};
const BADGE_TEXT = { AAA: 'AAA', AA: 'AA', 'AA large': 'Large only', Fail: 'Fails' };

/** Non-text elements (icons, borders, chart bars) only need 3:1. */
function uiLevel(ratio) {
  return ratio >= 3 ? 'Pass' : 'Fail';
}

const hex = (value) => `#${value.replace('#', '').toUpperCase()}`;

/**
 * Scores every preset on the pairs the mockup really draws, with the same WCAG maths
 * (and the same text-colour fallback) the mockups use. Nothing here is typed in by hand.
 *
 * @param {object} props
 * @param {Array<{name:string,primary:string,secondary:string,accent:string,background:string,text:string}>} props.presets
 * @param {{ body: string, onPrimary: string, onAccent: string, secondaryUi: string }} props.labels
 *   what each pair is used for in this mockup
 */
export default function PresetContrastAudit({ presets, labels }) {
  const rows = presets.map((preset) => {
    const p = {
      primary: hex(preset.primary),
      secondary: hex(preset.secondary),
      accent: hex(preset.accent),
      background: hex(preset.background),
      text: hex(preset.text),
    };
    const accentLabel = pickReadableText(p.accent, p.text);
    const body = getContrastRatio(p.text, p.background);
    const onPrimary = getContrastRatio('#FFFFFF', p.primary);
    const onAccent = getContrastRatio(accentLabel, p.accent);
    const secondaryUi = getContrastRatio(p.secondary, p.background);
    return { name: preset.name, p, accentLabel, body, onPrimary, onAccent, secondaryUi };
  });

  const weakest = rows
    .flatMap((row) => [
      { row, pair: labels.body, ratio: row.body, need: 4.5 },
      { row, pair: labels.onPrimary, ratio: row.onPrimary, need: 4.5 },
      { row, pair: labels.onAccent, ratio: row.onAccent, need: 4.5 },
      { row, pair: labels.secondaryUi, ratio: row.secondaryUi, need: 3 },
    ])
    .filter((item) => item.ratio < item.need)
    .sort((a, b) => a.ratio - b.ratio);

  const allPass = rows.filter(
    (row) => row.body >= 4.5 && row.onPrimary >= 4.5 && row.onAccent >= 4.5 && row.secondaryUi >= 3
  );

  const Cell = ({ ratio, ui }) => {
    const level = ui ? uiLevel(ratio) : wcagLevel(ratio);
    const style = ui ? (level === 'Pass' ? BADGE.AA : BADGE.Fail) : BADGE[level];
    const label = ui ? (level === 'Pass' ? '3:1 ✓' : 'Under 3:1') : BADGE_TEXT[level];
    return (
      <span className="whitespace-nowrap">
        <span className="font-mono tabular-nums">{formatRatio(ratio)}</span>{' '}
        <span className={`ml-1 rounded-full px-2 py-0.5 text-xs font-semibold ${style}`}>{label}</span>
      </span>
    );
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">Preset</th>
                <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">{labels.body}</th>
                <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">{labels.onPrimary}</th>
                <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">{labels.onAccent}</th>
                <th scope="col" className="px-3 sm:px-4 py-2.5 font-semibold">{labels.secondaryUi}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name} className="border-b border-gray-100 dark:border-gray-800 last:border-0 align-top">
                  <td className="px-3 sm:px-4 py-3">
                    <div className="font-semibold text-gray-900 dark:text-white">{row.name}</div>
                    <div className="mt-1 flex h-4 w-24 overflow-hidden rounded border border-gray-200 dark:border-gray-600" aria-hidden>
                      {[row.p.primary, row.p.secondary, row.p.accent, row.p.background, row.p.text].map((c, i) => (
                        <span key={`${c}-${i}`} className="flex-1" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                  </td>
                  <td className="px-3 sm:px-4 py-3"><Cell ratio={row.body} /></td>
                  <td className="px-3 sm:px-4 py-3"><Cell ratio={row.onPrimary} /></td>
                  <td className="px-3 sm:px-4 py-3">
                    <Cell ratio={row.onAccent} />
                    <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {row.accentLabel === row.p.text ? 'Palette text colour' : row.accentLabel === '#FFFFFF' ? 'White' : 'Near-black'} on {row.p.accent}
                    </div>
                  </td>
                  <td className="px-3 sm:px-4 py-3"><Cell ratio={row.secondaryUi} ui /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="leading-relaxed">
        {allPass.length === rows.length
          ? `All ${rows.length} presets pass every pair above.`
          : allPass.length > 0
            ? `${allPass.map((r) => r.name).join(' and ')} ${allPass.length === 1 ? 'passes' : 'pass'} every pair above. `
            : `None of the ${rows.length} presets passes every pair. `}
        {weakest.length > 0
          ? `The weakest spot is ${weakest[0].pair.toLowerCase()} in ${weakest[0].row.name} at ${formatRatio(weakest[0].ratio)}, under the ${weakest[0].need}:1 it needs${weakest.length > 1 ? `, and ${weakest.length - 1} other pair${weakest.length - 1 === 1 ? ' falls' : 's fall'} short as well` : ''}. Load that preset above and adjust the colour before you copy it into your project.`
          : ''}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
        Text pairs need 4.5:1 for WCAG AA (7:1 for AAA). Icons, chart bars and other non-text elements need 3:1
        against what is next to them. Ratios are calculated with the same formula as the{' '}
        <a href="/tools/contrast-checker" className="text-purple-600 dark:text-purple-400 hover:underline">contrast checker</a>,
        and the button label colour follows the same rule as the mockup: the palette&apos;s text colour when it
        reaches 4.5:1, otherwise whichever of it, white and near-black reads best.
      </p>
    </div>
  );
}
