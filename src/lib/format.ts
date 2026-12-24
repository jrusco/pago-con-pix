/** Build-time formatting for the homepage. */
type Range = [number, number];

/** The summary states the USD card range first, then the pesos PIX range. */
export function savingsRanges(summary: string): { usdCard: Range; pesosPix: Range } {
  const [usdCard, pesosPix] = [...summary.matchAll(/entre (\d+)% y (\d+)%/g)].map(
    (m): Range => [Number(m[1]), Number(m[2])],
  );
  if (!usdCard || !pesosPix) throw new Error('meta.macro_summary_es must state two "entre X% y Y%" ranges');
  return { usdCard, pesosPix };
}

export function formatDate(iso: string): string {
  return iso.split('-').reverse().join('/');
}

const FIGURE = /((?:R\$|USD|\$) ?\d+(?:\.\d{3})*|\d+(?:\.\d{3})* USDT)/;

/** Splits text so that odd indexes are figures, which the page sets in the mono font. */
export function splitFigures(text: string): string[] {
  return text.split(FIGURE);
}
