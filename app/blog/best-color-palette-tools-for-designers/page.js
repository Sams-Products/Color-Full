import { permanentRedirect } from 'next/navigation';

/**
 * Retired post. It promised a roundup of palette tools but did not review any, so it was folded into the
 * tools hub. next.config.mjs already sends /blog/best-color-palette-tools-for-designers to /tools with a 301;
 * this keeps the same behaviour if that rule is ever removed. Safe to delete this folder.
 */
export default function RetiredPaletteToolsPost() {
  permanentRedirect('/tools');
}
