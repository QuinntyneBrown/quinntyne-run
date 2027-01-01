// Serves https://run.local on the shared HTTPS gateway of this Mac, from the files of the last deploy.
// Installed beside wwwroot by scripts/deploy-local. It runs inside the gateway that also serves Tutti,
// so it answers only its own name, only this computer, and never throws.
import { readFile } from 'node:fs/promises';
import { extname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'run.local';
const LOCAL = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);
const ROOT = fileURLToPath(new URL('./wwwroot', import.meta.url));
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.mp3': 'audio/mpeg',
  '.txt': 'text/plain; charset=utf-8',
};

/** Returns false when the request is for another site. */
export function routeQuinntyneRun(req, res) {
  const named = (req.socket.servername || '').toLowerCase() === HOST;
  const asked = /^run\.local(:443)?$/i.test(req.headers.host || '');
  if (!named && !asked) return false;
  if (!named || !asked || !LOCAL.has(req.socket.remoteAddress)) res.writeHead(421).end();
  else if (req.method !== 'GET' && req.method !== 'HEAD') res.writeHead(405, { Allow: 'GET, HEAD' }).end();
  else void serve(req, res).catch(() => (res.headersSent ? res.destroy() : res.writeHead(404).end()));
  return true;
}

async function serve(req, res) {
  const path = decodeURIComponent(req.url.split('?')[0]);
  const file = join(ROOT, path === '/' ? 'index.html' : path);
  const type = TYPES[extname(file)];
  if (!type || path.includes('\0') || !file.startsWith(ROOT + sep)) return void res.writeHead(404).end();
  const body = await readFile(file);
  // A browser asks for music in parts, and cannot repeat it otherwise.
  const part = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  const from = part ? Number(part[1]) : 0;
  const to = part?.[2] ? Math.min(Number(part[2]), body.length - 1) : body.length - 1;
  if (part && from > to) return void res.writeHead(416, { 'Content-Range': `bytes */${body.length}` }).end();
  res.writeHead(part ? 206 : 200, {
    'Content-Type': type,
    'Content-Length': to - from + 1,
    'Accept-Ranges': 'bytes',
    ...(part && { 'Content-Range': `bytes ${from}-${to}/${body.length}` }),
    // Built files have a hash in their name. The page itself is always asked for again.
    'Cache-Control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    // YouTube refuses to play for a page that does not say its origin.
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy':
      "default-src 'self'; script-src 'self' https://www.youtube.com; frame-src https://www.youtube-nocookie.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; frame-ancestors 'none'; base-uri 'self'; form-action 'none'",
  });
  res.end(req.method === 'HEAD' ? undefined : body.subarray(from, to + 1));
}
