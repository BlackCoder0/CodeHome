const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const root = __dirname;
const address = 'http://127.0.0.1:4187/';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const server = http.createServer((request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405, { Allow: 'GET, HEAD' }).end(); return; }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, address).pathname);
    if (pathname.includes('\0')) throw new Error('Invalid path');
  } catch { response.writeHead(400).end('Bad request'); return; }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep)) { response.writeHead(403).end('Forbidden'); return; }
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) { response.writeHead(404).end('Not found'); return; }
    response.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': stat.size, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    if (request.method === 'HEAD') { response.end(); return; }
    fs.createReadStream(file).on('error', () => response.destroy()).pipe(response);
  });
});
if (require.main === module) {
  function openBrowser() {
    if (process.platform === 'win32' && process.argv.includes('--open')) spawn('cmd.exe', ['/d', '/c', 'start', '', address], { windowsHide: true });
  }
  function openIfAlreadyRunning() {
    const request = http.get(address, (response) => {
      let html = '';
      response.setEncoding('utf8');
      response.on('data', (chunk) => { if (html.length < 4096) html += chunk.slice(0, 4096 - html.length); });
      response.on('end', () => {
        if (response.statusCode === 200 && html.includes('<title>船行 · 字符潮汐 — Living ASCII 开屏实验</title>')) {
          console.log(`Living ASCII Boat Wake is already running: ${address}`);
          openBrowser();
        } else {
          console.error(`Port 4187 is occupied by another service. Close that service or change this lab's port.`);
          process.exitCode = 1;
        }
      });
    });
    request.setTimeout(2000, () => request.destroy(new Error('Timed out checking the existing service')));
    request.on('error', (error) => { console.error(`Could not verify the service on port 4187: ${error.message}`); process.exitCode = 1; });
  }
  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE' && process.argv.includes('--open')) { openIfAlreadyRunning(); return; }
    console.error(error.code === 'EADDRINUSE' ? `Port 4187 is in use. Open ${address} if this lab is already running.` : error.message);
    process.exitCode = 1;
  });
  server.listen(4187, '127.0.0.1', () => {
    console.log(`Living ASCII Boat Wake: ${address}\nPress Ctrl+C to stop.`);
    openBrowser();
  });
}
module.exports = server;

