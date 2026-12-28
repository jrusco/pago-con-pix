/**
 * Types and runtime validation for src/data/wallets.json (PRD section 5.1).
 * Unknown keys are errors: a typo such as "gotcha" must not pass silently.
 * To add a field, add it to the type and to the check table here.
 */
export const FUNDING_CURRENCIES = ['ars', 'usd', 'bank'] as const;
export type FundingCurrency = (typeof FUNDING_CURRENCIES)[number];

export interface Wallet {
  name: string;
  funding_currency: FundingCurrency;
  limit_reference: string;
  gotchas: [string, ...string[]];
  support_url: string;
  official_source_url: string;
  last_verified: string;
}

export interface WalletMeta {
  last_verified: string;
  macro_summary_es: string;
  limit_disclaimer_es: string;
}

export interface WalletFile {
  meta: WalletMeta;
  wallets: Wallet[];
}

/** Returns an error message, or null when the value is valid. */
type Check = (value: unknown) => string | null;

const text: Check = (v) => (typeof v === 'string' && v.trim() !== '' ? null : 'must be a non-empty string');

const currency: Check = (v) =>
  (FUNDING_CURRENCIES as readonly unknown[]).includes(v) ? null : `must be one of ${FUNDING_CURRENCIES.join(', ')}`;

const textList: Check = (v) =>
  Array.isArray(v) && v.length > 0 && v.every((item) => text(item) === null)
    ? null
    : 'must be a non-empty array of non-empty strings';

const httpsUrl: Check = (v) =>
  typeof v === 'string' && v.startsWith('https://') && !/\s/.test(v) && URL.canParse(v)
    ? null
    : 'must be a valid https URL';

const isoDate: Check = (v) => {
  const error = 'must be a real date as YYYY-MM-DD';
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return error;
  const date = new Date(`${v}T00:00:00Z`);
  // Date rolls 2026-02-30 over to March, so compare the round trip.
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(v) ? null : error;
};

const META_CHECKS: Record<keyof WalletMeta, Check> = {
  last_verified: isoDate,
  macro_summary_es: text,
  limit_disclaimer_es: text,
};

const WALLET_CHECKS: Record<keyof Wallet, Check> = {
  name: text,
  funding_currency: currency,
  limit_reference: text,
  gotchas: textList,
  support_url: httpsUrl,
  official_source_url: httpsUrl,
  last_verified: isoDate,
};

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

function checkObject(value: unknown, checks: Record<string, Check>, path: string): string[] {
  if (!isObject(value)) return [`${path} must be an object`];
  const unknownKeys = Object.keys(value)
    .filter((key) => !Object.hasOwn(checks, key))
    .map((key) => `${path}.${key} is not a known field`);
  const fieldErrors = Object.entries(checks).flatMap(([key, check]) => {
    const error = Object.hasOwn(value, key) ? check(value[key]) : 'is missing';
    return error ? [`${path}.${key} ${error}`] : [];
  });
  return [...unknownKeys, ...fieldErrors];
}

/** Returns the data typed, or throws with every problem listed. */
export function parseWalletFile(data: unknown): WalletFile {
  if (!isObject(data)) throw new Error('wallet file must be an object');
  const errors = Object.keys(data)
    .filter((key) => key !== 'meta' && key !== 'wallets')
    .map((key) => `${key} is not a known field`);
  errors.push(...checkObject(data.meta, META_CHECKS, 'meta'));
  if (Array.isArray(data.wallets) && data.wallets.length > 0) {
    errors.push(...data.wallets.flatMap((wallet, i) => checkObject(wallet, WALLET_CHECKS, `wallets[${i}]`)));
  } else {
    errors.push('wallets must be a non-empty array');
  }
  if (errors.length > 0) throw new Error(`Invalid wallet data:\n${errors.join('\n')}`);
  return data as unknown as WalletFile;
}

/** Support is unconfirmed, so this wallet is listed apart, with its status note. */
const UNCONFIRMED_WALLET = 'Ualá';

/** Wallets for the help directory: alphabetical per currency, so none looks ranked. */
export function helpDirectory(wallets: Wallet[]) {
  const group = (currency: FundingCurrency) =>
    wallets
      .filter((w) => w.funding_currency === currency && w.name !== UNCONFIRMED_WALLET)
      .sort((a, b) => a.name.localeCompare(b.name, 'es'));
  return {
    ars: group('ars'),
    usd: group('usd'),
    bank: group('bank'),
    unconfirmed: wallets.filter((w) => w.name === UNCONFIRMED_WALLET),
  };
}
