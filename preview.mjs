import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('dist/', import.meta.url));
const types = { '.css':'text/css', '.html':'text/html', '.js':'text/javascript',
  '.svg':'image/svg+xml', '.png':'image/png', '.webp':'image/webp', '.ico':'image/x-icon',
  '.woff2':'font/woff2', '.pdf':'application/pdf', '.webmanifest':'application/manifest+json' };
const openBrowser = process.argv.includes('--open') && process.platform === 'darwin';
const port = openBrowser ? 4173 : Number(process.env.PORT || 4173);
const server = createServer(async (request,response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    let file = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (!(file + sep).startsWith(root)) throw new Error();
    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        response.writeHead(302, { Location: './' + url.pathname.split('/').at(-1) + '/' + url.search }).end();
        return;
      }
      file = join(file,'index.html');
    }
    const { size } = await stat(file);
    response.writeHead(200, { 'Content-Type':types[extname(file)] || 'application/octet-stream',
      'Content-Length':size, 'Cache-Control':'no-cache' });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).on('error', () => response.destroy()).pipe(response);
  } catch { response.writeHead(404).end('Page not found'); }
});
server.once('error', error => {
  if (error.code === 'EADDRINUSE' && openBrowser) server.listen(0, '127.0.0.1');
  else throw error;
});
server.on('listening', () => {
  const url = `http://127.0.0.1:${server.address().port}/`;
  console.log(`Preview on ${url}   (Control+C to stop)`);
  if (openBrowser) execFile('/usr/bin/open', [url]);
});
server.listen(port,'127.0.0.1');
