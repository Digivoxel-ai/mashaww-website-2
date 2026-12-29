#!/usr/bin/env node
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = process.env.PORT || 3000;
const ROOT = path.dirname(fileURLToPath(import.meta.url));

const MIME = {
  '.html':      'text/html; charset=utf-8',
  '.css':       'text/css; charset=utf-8',
  '.js':        'application/javascript; charset=utf-8',
  '.mjs':       'application/javascript; charset=utf-8',
  '.json':      'application/json; charset=utf-8',
  '.png':       'image/png',
  '.jpg':       'image/jpeg',
  '.jpeg':      'image/jpeg',
  '.gif':       'image/gif',
  '.svg':       'image/svg+xml',
  '.webp':      'image/webp',
  '.avif':      'image/avif',
  '.ico':       'image/x-icon',
  '.woff':      'font/woff',
  '.woff2':     'font/woff2',
  '.ttf':       'font/ttf',
  '.otf':       'font/otf',
  '.mp4':       'video/mp4',
  '.webm':      'video/webm',
  '.ogg':       'video/ogg',
  '.mp3':       'audio/mpeg',
  '.framercms': 'application/octet-stream',
};

const server = http.createServer((req, res) => {
  let url;
  try {
    url = decodeURIComponent(req.url.split('?')[0]);
    if (url.includes('\0')) throw new Error('null byte');
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }
  if (req.method === 'POST' && url === '/api/contact') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) req.destroy();
    });
    req.on('end', () => {
      try {
        const entry = JSON.parse(body || '{}');
        const storePath = path.join(ROOT, 'enquiries.json');
        let list = [];
        if (fs.existsSync(storePath)) {
          try { list = JSON.parse(fs.readFileSync(storePath, 'utf8') || '[]'); } catch { list = []; }
        }
        list.push({ id: Date.now(), ...entry });
        fs.writeFileSync(storePath, JSON.stringify(list, null, 2), 'utf8');
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ ok: true }));
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false }));
      }
    });
    return;
  }
  if (req.method === 'POST' && url === '/api/newsletter') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e5) req.destroy();
    });
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const email = String(data.email || '').trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          res.writeHead(400, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
          res.end(JSON.stringify({ ok: false, error: 'invalid_email' }));
          return;
        }
        const storePath = path.join(ROOT, 'newsletter-subscribers.json');
        let list = [];
        if (fs.existsSync(storePath)) {
          try { list = JSON.parse(fs.readFileSync(storePath, 'utf8') || '[]'); } catch { list = []; }
        }
        if (list.some((item) => String(item.email || '').toLowerCase() === email)) {
          res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
          res.end(JSON.stringify({ ok: true, status: 'duplicate' }));
          return;
        }
        list.push({ id: Date.now(), email, subscribedAt: new Date().toISOString() });
        fs.writeFileSync(storePath, JSON.stringify(list, null, 2), 'utf8');
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ ok: true, status: 'subscribed' }));
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false }));
      }
    });
    return;
  }
  if (url === '/') url = '/index.html';

  let filePath = path.join(ROOT, url);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const serveFile = (pathToFile, status = 200) => {
    fs.stat(pathToFile, (err, stats) => {
      if (err || !stats.isFile()) {
        // Clean URLs: /about -> about.html; unknown pages get 404.html
        if (!path.extname(pathToFile)) {
          return serveFile(pathToFile.replace(/[\\/]+$/, '') + '.html');
        }
        if (!path.extname(url) && status !== 404) {
          return serveFile(path.join(ROOT, '404.html'), 404);
        }
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext  = path.extname(pathToFile).toLowerCase();
      const mime = MIME[ext] || 'application/octet-stream';
      const total = stats.size;
      const range = req.headers.range;
      const cacheControl = ext === '.html' ? 'no-cache' : 'public, max-age=86400';

      if (range && status === 200) {
        const parts = range.replace(/bytes=/, '').split('-');
        const start = parseInt(parts[0], 10) || 0;
        const end = parts[1] ? Math.min(parseInt(parts[1], 10), total - 1) : total - 1;
        if (start >= total || start > end) {
          res.writeHead(416, { 'Content-Range': `bytes */${total}` });
          res.end();
          return;
        }
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${total}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': end - start + 1,
          'Content-Type': mime,
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': cacheControl,
        });
        if (req.method === 'HEAD') { res.end(); return; }
        fs.createReadStream(pathToFile, { start, end }).pipe(res);
        return;
      }

      res.writeHead(status, {
        'Content-Type': mime,
        'Content-Length': total,
        'Accept-Ranges': 'bytes',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': cacheControl,
      });
      if (req.method === 'HEAD') { res.end(); return; }
      fs.createReadStream(pathToFile).pipe(res);
    });
  };

  serveFile(filePath);
});

const ANSI = {
  reset: '\x1b[0m',
  primary: '\x1b[38;2;250;178;131m',
  soft: '\x1b[38;2;255;192;159m',
  text: '\x1b[38;2;238;238;238m',
  muted: '\x1b[38;2;128;128;128m',
  border: '\x1b[38;2;72;72;72m',
  success: '\x1b[38;2;127;216;143m',
  info: '\x1b[38;2;86;182;194m',
  accent: '\x1b[38;2;157;124;216m',
  warning: '\x1b[38;2;245;167;66m',
  command: '\x1b[38;2;255;192;159m',
  error: '\x1b[38;2;224;108;117m',
};

function color(name, value) {
  return ANSI[name] + value + ANSI.reset;
}

function fitValue(value, width) {
  const text = String(value);
  if (text.length <= width) return text;
  if ((text.includes('\\') || text.includes('/')) && width > 12) {
    const separator = text.includes('\\') ? '\\' : '/';
    const prefix = text.startsWith(separator) ? separator : '';
    const parts = text.split(/[\\/]+/).filter(Boolean);
    const compact = prefix + parts.map((part, index) => {
      if (index === parts.length - 1) return part;
      if (/^[A-Za-z]:$/.test(part)) return part;
      return part.length > 5 ? part.slice(0, 3) + '..' : part;
    }).join(separator);
    if (compact.length <= width) return compact;
    const tail = Math.max(8, Math.floor(width * 0.45));
    const head = Math.max(0, width - tail - 4);
    return compact.slice(0, head) + separator + '..' + separator + compact.slice(-tail);
  }
  return width <= 3 ? '.'.repeat(Math.max(0, width)) : text.slice(0, width - 2) + '..';
}

function frameLine(label, value, colorName = 'text') {
  const labelText = label.padEnd(10);
  const valueWidth = Math.max(0, 56 - labelText.length);
  const shown = fitValue(value, valueWidth);
  const pad = Math.max(0, 56 - labelText.length - shown.length);
  console.log('  ' + color('border', '│ ') + color('muted', labelText) + color(colorName, shown) + ' '.repeat(pad) + color('border', ' │'));
}

function drawServerUi() {
  console.log('');
  console.log('  ' + color('border', '╭─' + '─'.repeat(56) + '─╮'));
  console.log('  ' + color('border', '│ ') + color('text', '  Framer Export preview server') + ' '.repeat(26) + color('border', ' │'));
  console.log('  ' + color('border', '├─' + '─'.repeat(56) + '─┤'));
  frameLine('URL', 'http://localhost:' + PORT, 'primary');
  frameLine('Root', ROOT, 'soft');
  frameLine('Run', 'node serve.js', 'command');
  frameLine('Mode', 'static mirror + clean URLs', 'accent');
  console.log('  ' + color('border', '╰─' + '─'.repeat(56) + '─╯'));
  console.log('');
  console.log('  ' + color('success', 'ready') + color('muted', '  press Ctrl+C to stop') + '\n');
}

server.listen(PORT, () => {
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const steps = ['Preparing server', 'Checking exported files', 'Binding local port', 'Serving static mirror'];
  const stepColors = ['text', 'info', 'warning', 'success'];
  let i = 0;
  const timer = setInterval(() => {
    const stepIndex = Math.min(steps.length - 1, Math.floor(i / 6));
    const step = steps[stepIndex];
    const dots = color('error', '.'.repeat(i % 4).padEnd(3, ' '));
    process.stdout.write('\r\x1B[2K  ' + color('primary', frames[i % frames.length]) + ' ' + color(stepColors[stepIndex], step) + dots);
    i++;
  }, 80);

  setTimeout(() => {
    clearInterval(timer);
    process.stdout.write('\r\x1B[2K');
    drawServerUi();
  }, 1280);
});
