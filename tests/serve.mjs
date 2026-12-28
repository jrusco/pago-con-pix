// Static server for dist/ that mimics wrangler.jsonc: no trailing slash, 404 page, global _headers.
import { readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.txt': 'text/plain',
};
const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile();

export async function serve(port = 0) {
  // The "/*" block of _headers, so the browser enforces the real CSP.
  const block = readFileSync(join(dist, '_headers'), 'utf8').split(/\n\s*\n/)[0];
  const headers = Object.fromEntries([...block.matchAll(/^\s+([\w-]+):\s*(.+)$/gm)].map((m) => [m[1], m[2]]));
  if (!headers['Content-Security-Policy']) throw new Error('_headers: CSP not found in the first block');
  const server = createServer((req, res) => {
    const path = join(dist, normalize(new URL(req.url, 'http://x').pathname));
    const file = [path, `${path}.html`, join(path, 'index.html')].find(isFile);
    const target = file ?? join(dist, '404.html');
    res.writeHead(file ? 200 : 404, { ...headers, 'Content-Type': TYPES[extname(target)] ?? 'application/octet-stream' });
    res.end(readFileSync(target));
  });
  await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));
  return { server, url: `http://127.0.0.1:${server.address().port}` };
}
