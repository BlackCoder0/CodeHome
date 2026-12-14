const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const root = __dirname;
const address = 'http://127.0.0.1:4178/';
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.points': 'application/octet-stream',
  '.md': 'text/plain; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

const server = http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, address).pathname);
    if (pathname.includes('\0')) throw new Error('Invalid path');
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep)) {
    response.writeHead(403).end('Forbidden');
    return;
  }
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) {
      response.writeHead(404).end('Not found');
      return;
    }
    response.writeHead(200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
    });
    if (request.method === 'HEAD') return response.end();
    fs.createReadStream(file).on('error', () => response.destroy()).pipe(response);
  });
});
if (require.main === module) {
  server.on('error', (error) => {
    console.error(error.code === 'EADDRINUSE'
      ? `Port 4178 is in use. If Contact Particle Field is already running, open ${address}`
      : error.message);
    process.exitCode = 1;
  });
  server.listen(4178, '127.0.0.1', () => {
    console.log(`Contact Particle Field: ${address}\nKeep this window open. Press Ctrl+C to stop.`);
    if (process.platform === 'win32' && process.argv.includes('--open')) {
      // start is a Windows shell builtin; the address is a fixed local constant.
      spawn('cmd.exe', ['/d', '/c', 'start', '', address], { windowsHide: true });
    }
  });
}

module.exports = server;
