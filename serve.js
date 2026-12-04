import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const types = new Map([
  ['html', 'text/html; charset=utf-8'],
  ['css', 'text/css; charset=utf-8'],
  ['js', 'text/javascript; charset=utf-8'],
  ['png', 'image/png'],
]);
const port = Number(process.env.POE2_GUIDE_PORT || 4173);
const site = new URL('./site/', import.meta.url);

createServer(async (request, response) => {
  const path = (request.url || '/').split('?')[0];
  const file = path === '/' ? 'index.html' : path.slice(1);
  const type = types.get(file.split('.').at(-1));

  if (!type || !/^(?:[\w-]+\/)*[\w-]+\.\w+$/.test(file)) {
    response.writeHead(404).end('Not found');
    return;
  }

  try {
    const content = await readFile(new URL(file, site));
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(content);
  } catch (error) {
    response.writeHead(error.code === 'ENOENT' ? 404 : 500).end('Unable to open page');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Local guide: http://127.0.0.1:${port}/`);
});
