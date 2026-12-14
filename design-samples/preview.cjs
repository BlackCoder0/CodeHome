const { createServer } = require('node:http');
const { createReadStream, stat } = require('node:fs');
const path = require('node:path');

const root = path.dirname(__dirname);
const port = Number(process.argv[2] || 4370);
const contentTypes = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ttf': 'font/ttf',
};

const server = createServer((request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) return response.writeHead(405).end();
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
  } catch {
    return response.writeHead(400).end();
  }

  if (pathname === '/' || pathname === '/design-samples/') {
    return response.writeHead(302, { Location: '/design-samples/index.html' }).end();
  }

  const file = path.resolve(root, `.${pathname}`);
  const folders = ['design-samples', 'public'];
  if (!folders.some(folder => file.startsWith(path.join(root, folder) + path.sep))) {
    return response.writeHead(404).end();
  }

  const contentType = contentTypes[path.extname(file)];
  stat(file, (error, info) => {
    if (error || !info.isFile() || !contentType) return response.writeHead(404).end();
    response.writeHead(200, { 'Content-Type': contentType, 'Content-Length': info.size });
    if (request.method === 'HEAD') return response.end();
    const stream = createReadStream(file);
    stream.on('error', () => response.destroy());
    stream.pipe(response);
  });
});

server.listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/design-samples/`));
