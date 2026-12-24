import { readFileSync } from 'node:fs';
import { parseWalletFile } from '../src/lib/wallets.ts';

const file = new URL('../src/data/wallets.json', import.meta.url);
const { wallets } = parseWalletFile(JSON.parse(readFileSync(file, 'utf8')));
console.log(`wallets.json: ${wallets.length} wallets valid`);
