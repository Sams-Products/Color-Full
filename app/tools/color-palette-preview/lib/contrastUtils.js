const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 };
};

const getLuminance = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  const [rs, gs, bs] = [r, g, b].map((val) => {
    const channel = val / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

export function getContrastRatio(color1, color2) {
  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Near-black used when neither the palette's text colour nor white is readable (e.g. light accents in dark themes). */
const DARK_TEXT = '#0F172A';

/**
 * Prefer `preferred` on `background` when it reaches 4.5:1. Otherwise use whichever of `preferred`,
 * `fallback` (white) and a near-black reads best, so a light accent in a dark palette gets dark text.
 */
export function pickReadableText(background, preferred, fallback = '#FFFFFF') {
  if (getContrastRatio(background, preferred) >= 4.5) return preferred;
  return [preferred, fallback, DARK_TEXT].reduce((best, candidate) =>
    getContrastRatio(background, candidate) > getContrastRatio(background, best) ? candidate : best
  );
}
