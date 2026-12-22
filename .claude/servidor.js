// Servidor local só para pré-visualizar o site (não vai para a hospedagem)
const http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.resolve(__dirname, '..');
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };
http.createServer((req, res) => {
  let nome;
  try { nome = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400).end(); return; }
  const arq = path.join(raiz, nome === '/' ? 'index.html' : nome);
  const rel = path.relative(raiz, arq);
  if (rel.startsWith('.') || path.isAbsolute(rel)) { res.writeHead(403).end(); return; }
  fs.stat(arq, (e, s) => {
    if (e || !s.isFile()) { res.writeHead(404).end('Não encontrado'); return; }
    const h = { 'Content-Type': tipos[path.extname(arq).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes' };
    const r = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    if (r && +r[1] < s.size) {
      const a = +r[1], b = Math.min(r[2] ? +r[2] : s.size - 1, s.size - 1);
      res.writeHead(206, { ...h, 'Content-Range': `bytes ${a}-${b}/${s.size}`, 'Content-Length': b - a + 1 });
      fs.createReadStream(arq, { start: a, end: b }).pipe(res);
    } else { res.writeHead(200, { ...h, 'Content-Length': s.size }); fs.createReadStream(arq).pipe(res); }
  });
}).listen(8791, '127.0.0.1');
