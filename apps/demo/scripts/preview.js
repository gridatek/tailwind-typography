#!/usr/bin/env node

/**
 * This script serves the production build (dist/demo/browser) for the Playwright tests
 */

const fs = require('fs');
const http = require('http');
const path = require('path');

const PORT = 4202;
const root = path.join(__dirname, '../dist/demo/browser');
const contentTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript',
};

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('❌ No production build found. Run "npm run build" first.');
  process.exit(1);
}

http
  .createServer((request, response) => {
    const { pathname } = new URL(request.url, `http://localhost:${PORT}`);
    const file = path.join(root, pathname === '/' ? 'index.html' : path.normalize(pathname));

    fs.readFile(file, (error, content) => {
      if (error) {
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200, { 'Content-Type': contentTypes[path.extname(file)] }).end(content);
    });
  })
  .listen(PORT, 'localhost', () => console.log(`Serving ${root} at http://localhost:${PORT}`));
