// theokit-app — single Node server (one server per project, Vercel/Next.js model).
//
// LIVE fixture for the cleanroom-up-live-test-mandate: a zero-dependency stdlib
// HTTP server so the platform's canonical Node Dockerfile builds + runs
// deterministically. Declared in .theo/services.json as runtime=node, port=8080,
// healthcheck=/health. Started by the platform with `node server.js`.
'use strict';

const http = require('node:http');

const PORT = Number(process.env.PORT || 8080);

const server = http.createServer((req, res) => {
  const send = (status, body) => {
    const payload = JSON.stringify(body);
    res.writeHead(status, {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
    });
    res.end(payload);
  };

  if (req.url === '/health') {
    send(200, { status: 'ok', service: 'web', runtime: 'node' });
    return;
  }
  send(200, { service: 'web', runtime: 'node', path: req.url });
});

server.listen(PORT, '0.0.0.0', () => {
  // eslint-disable-next-line no-console
  console.log(`theokit-app web (node) listening on :${PORT}`);
});
