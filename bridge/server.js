/**
 * Local PC Media Bridge — standalone zero-dependency Node.js server.
 *
 * Runs only on the developer's PC (never deployed): toggles the Windows
 * Media Play/Pause key so the client can pause/resume background music
 * in sync with "Gioco delle Sedie" rounds.
 *
 * Built with Node built-ins only (`http`, `child_process`). No npm packages.
 * CORS is open (`*`) so any local dev origin can reach it; it listens on
 * localhost only and is never exposed publicly.
 */
'use strict';

const http = require('node:http');
const { exec } = require('node:child_process');

const PORT = 3001;
const HOST = '127.0.0.1';

// Media Play/Pause virtual key code (0xB3), sent via WScript.Shell.
const TOGGLE_COMMAND =
  'powershell -NoProfile -Command "(New-Object -ComObject WScript.Shell).SendKeys([char]179)"';

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer((req, res) => {
  // CORS preflight: answer immediately, no body needed.
  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  if (req.method === 'POST' && req.url === '/toggle-media') {
    exec(TOGGLE_COMMAND, (error, stdout, stderr) => {
      if (error) {
        console.error('[bridge] toggle failed:', error.message || stderr);
        sendJson(res, 500, { ok: false });
        return;
      }
      console.log('[bridge] media toggle sent');
      sendJson(res, 200, { ok: true });
    });
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Not found' });
});

server.listen(PORT, HOST, () => {
  console.log(`[bridge] Local Media Bridge listening on http://${HOST}:${PORT}`);
});