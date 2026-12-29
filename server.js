import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
http.createServer(async (req, res) => {
  const requested = req.url === '/' ? '/index.html' : req.url;
  // The browser app imports the shared analysis module from /src.
  // Serve that module from the project source tree while keeping the
  // remaining static surface inside public/.
  const file = requested.startsWith('/src/')
    ? path.join(root, requested)
    : path.join(root, 'public', requested);
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': `${mime[path.extname(file)] || 'text/plain'}; charset=utf-8` });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
}).listen(process.env.PORT || 3000, () => console.log('FirstResponse running at http://localhost:3000'));
