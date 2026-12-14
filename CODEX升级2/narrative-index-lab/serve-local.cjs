const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const root = __dirname;
const address = 'http://127.0.0.1:4190/';
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};
const server = http.createServer((request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, address).pathname); }
  catch { response.writeHead(400).end('Bad request'); return; }
  const file = path.resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
  if (!file.startsWith(`${root}${path.sep}`)) { response.writeHead(403).end('Forbidden'); return; }
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) { response.writeHead(404).end('Not found'); return; }
    response.writeHead(200, {
      'Content-Type': contentTypes[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    if (request.method === 'HEAD') { response.end(); return; }
    fs.createReadStream(file).pipe(response);
  });
});

if (require.main === module) {
  server.on('error', (error) => {
    console.error(error.code === 'EADDRINUSE' ? `Port 4190 is in use. Open ${address} if this preview is already running.` : error.message);
    process.exitCode = 1;
  });
  server.listen(4190, '127.0.0.1', () => {
    console.log(`Narrative Index Lab: ${address}\nPress Ctrl+C to stop.`);
    if (process.platform === 'win32' && process.argv.includes('--open')) spawn('cmd.exe', ['/d', '/c', 'start', '', address], { windowsHide: true });
  });
}

module.exports = server;
