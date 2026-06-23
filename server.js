const http  = require('http');
const https = require('https');
const fs    = require('fs');
const path  = require('path');

const PORT = process.env.PORT || 3000;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png':  'image/png',
  '.ico':  'image/x-icon',
};

// Tuya's Cloud API only allows CORS from its own domains, so the browser
// can't call it directly. Proxy same-origin requests through this server
// (server-to-server calls aren't subject to CORS).
function proxyTuya(req, res) {
  const targetHost = req.headers['x-tuya-endpoint'] || 'openapi.tuyain.com';
  const targetPath = req.url.replace(/^\/api\/tuya/, '');

  const headers = { ...req.headers };
  delete headers.host;
  delete headers['x-tuya-endpoint'];

  const proxyReq = https.request({
    hostname: targetHost,
    path: targetPath,
    method: req.method,
    headers,
  }, proxyRes => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res);
  });

  proxyReq.on('error', err => {
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: false, msg: 'Proxy error: ' + err.message }));
  });

  req.pipe(proxyReq);
}

http.createServer((req, res) => {
  if (req.url.startsWith('/api/tuya/')) { proxyTuya(req, res); return; }

  const url  = req.url.split('?')[0];
  const file = url === '/' ? '/index.html' : url;
  const ext  = path.extname(file).toLowerCase();
  const filePath = path.join(__dirname, file);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'text/plain' });
    res.end(data);
  });
}).listen(PORT, '127.0.0.1', () => {
  console.log(`\n  SAGE running at → http://localhost:${PORT}\n`);
});
