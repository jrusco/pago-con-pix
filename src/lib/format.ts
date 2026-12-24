/** Build-time formatting for the homepage. */
export function formatDate(iso: string): string {
  return iso.split('-').reverse().join('/');
}

const FIGURE = /((?:R\$|USD|\$) ?\d+(?:\.\d{3})*|\d+(?:\.\d{3})* USDT)/;

/** Splits text so that odd indexes are figures, which the page sets in the mono font. */
export function splitFigures(text: string): string[] {
  return text.split(FIGURE);
}
