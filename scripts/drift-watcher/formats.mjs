// Readers for xlsx, PDF and JSON embedded in HTML. Only node built-ins.
import { inflateRawSync, inflateSync } from 'node:zlib';

const MAX_INFLATED = 20_000_000;
const ENTITIES = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const ACCENTS = { acute: '\u0301', tilde: '\u0303', uml: '\u0308', grave: '\u0300', circ: '\u0302', cedil: '\u0327' };

export const decode = (text) =>
  text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (whole, name) => {
    if (name[0] === '#') {
      const code = /x/i.test(name[1]) ? parseInt(name.slice(2), 16) : Number(name.slice(1));
      return code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    }
    const accent = /^([a-z])(acute|tilde|uml|grave|circ|cedil)$/i.exec(name);
    if (accent) return (accent[1] + ACCENTS[accent[2].toLowerCase()]).normalize('NFC');
    return ENTITIES[name.toLowerCase()] ?? whole;
  });

// Reads the central directory, so local headers with deferred sizes also work.
function unzip(buffer, wanted) {
  const end = buffer.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (end < 0) throw new Error('not a zip file');
  const files = new Map();
  let at = buffer.readUInt32LE(end + 16);
  for (let i = buffer.readUInt16LE(end + 10); i > 0; i--) {
    if (buffer.readUInt32LE(at) !== 0x02014b50) throw new Error('bad zip directory');
    const method = buffer.readUInt16LE(at + 10);
    const size = buffer.readUInt32LE(at + 20);
    const nameLength = buffer.readUInt16LE(at + 28);
    const local = buffer.readUInt32LE(at + 42);
    const name = buffer.toString('utf8', at + 46, at + 46 + nameLength);
    at += 46 + nameLength + buffer.readUInt16LE(at + 30) + buffer.readUInt16LE(at + 32);
    if (!wanted.test(name)) continue;
    const start = local + 30 + buffer.readUInt16LE(local + 26) + buffer.readUInt16LE(local + 28);
    const data = buffer.subarray(start, start + size);
    const content = method === 8 ? inflateRawSync(data, { maxOutputLength: MAX_INFLATED }) : data;
    files.set(name, content.toString('utf8'));
  }
  return files;
}

// Returns one { text, cells } per non-empty worksheet row.
export function xlsxRows(buffer) {
  const files = unzip(buffer, /^xl\/(sharedStrings|worksheets\/[^/]+)\.xml$/);
  const plain = (name) => files.get(name).replace(/<(\/?)\w+:/g, '<$1'); // drop namespace prefixes
  const textOf = (xml) =>
    [...xml.matchAll(/<t(?:\s[^>]*)?(?<!\/)>([\s\S]*?)<\/t>/g)].map((m) => m[1]).join('');
  const shared = files.has('xl/sharedStrings.xml')
    ? [...plain('xl/sharedStrings.xml').matchAll(/<si\s*\/>|<si\b[^>]*>([\s\S]*?)<\/si>/g)].map((m) => textOf(m[1] ?? ''))
    : [];
  const sheets = [...files.keys()]
    .filter((name) => name.startsWith('xl/worksheets/'))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  return sheets.flatMap((sheet) =>
    [...plain(sheet).matchAll(/<row\b[^>]*?(?<!\/)>([\s\S]*?)<\/row>/g)].flatMap(([, row]) => {
      const cells = [...row.matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)]
        .map(([, attributes, inner = '']) => {
          const type = /\bt="(\w+)"/.exec(attributes)?.[1];
          const value = /<v>([\s\S]*?)<\/v>/.exec(inner)?.[1];
          if (type === 's') return shared[Number(value)] ?? '';
          return type === 'inlineStr' ? textOf(inner) : (value ?? '');
        })
        .map((cell) => decode(cell).replace(/\s+/g, ' ').trim())
        .filter(Boolean);
      return cells.length ? [{ text: cells.join(' | '), cells: cells.length }] : [];
    }),
  );
}

// Strings shown by Tj, TJ, ' and " in one content stream.
function shownText(stream) {
  const token = /\((?:\\[\s\S]|[^\\()]|\((?:\\[\s\S]|[^\\()])*\))*\)|<<|>>|<[0-9a-fA-F\s]*>|\/[^\s/<>()[\]]*|[A-Za-z'"*]+/g;
  const escapes = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' };
  let pending = '';
  let shown = '';
  for (const [value] of stream.matchAll(token)) {
    if (value === '<<' || value === '>>' || value[0] === '/') continue;
    if (value[0] === '(') {
      pending += value.slice(1, -1).replace(/\\(\r\n|\r|\n|[0-7]{1,3}|[\s\S])/g, (_, c) => {
        if (/^[\r\n]/.test(c)) return '';
        return /^[0-7]/.test(c) ? String.fromCharCode(parseInt(c, 8)) : (escapes[c] ?? c);
      });
    } else if (value[0] === '<') {
      pending += value.replace(/\s/g, '').toLowerCase();
    } else {
      if (['Tj', 'TJ', "'", '"'].includes(value)) shown += pending;
      pending = '';
    }
  }
  return shown;
}

// Returns '' when no text can be read (scanned, encrypted or unsupported filter).
export function pdfText(buffer) {
  const raw = buffer.toString('latin1');
  let shown = '';
  let maps = '';
  for (const match of raw.matchAll(/\bstream\r?\n/g)) {
    const start = match.index + match[0].length;
    const end = raw.indexOf('endstream', start);
    if (end < 0) continue;
    const dictionary = raw.slice(raw.lastIndexOf(' obj', match.index), match.index);
    if (/\/Subtype\s*\/Image|\/Length1\b/.test(dictionary)) continue;
    let data = raw.slice(start, end);
    if (/\/Filter/.test(dictionary)) {
      if (!/\/FlateDecode/.test(dictionary)) continue;
      try {
        data = inflateSync(buffer.subarray(start, end), { maxOutputLength: MAX_INFLATED }).toString('latin1');
      } catch {
        continue;
      }
    }
    // Font maps: without them, a renumbered font subset could hide a changed digit.
    if (/beginbf(char|range)/.test(data)) {
      maps += (data.match(/beginbf(char|range)[\s\S]*?endbf(char|range)/g) ?? []).join('');
    } else if (/\bBT\b/.test(data)) {
      shown += shownText(data);
    }
  }
  const text = shown.replace(/\s+/g, '');
  return text ? `${text}\n${maps.replace(/\s+/g, '')}` : '';
}

// Parses the object literal in `<name> = {...}`. It must be valid JSON.
export function embeddedJson(html, name) {
  const found = new RegExp(`${name.replace(/\./g, '\\.')}\\s*=\\s*\\{`).exec(html);
  if (!found) throw new Error('embedded object not found');
  const start = found.index + found[0].length - 1;
  let depth = 0;
  let quoted = false;
  for (let i = start; i < html.length; i++) {
    const char = html[i];
    if (quoted) {
      if (char === '\\') i++;
      else if (char === '"') quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === '{') depth++;
    else if (char === '}' && --depth === 0) return JSON.parse(html.slice(start, i + 1));
  }
  throw new Error('embedded object is not closed');
}
