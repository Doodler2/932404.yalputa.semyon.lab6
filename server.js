const express = require('express');
const { createServer } = require('node:http');
const path = require('node:path');
const { apiResult } = require('./public/logic');
const quotes = require('./quotes.json');

const publicDir = path.join(__dirname, 'public');

function createQuoteServer(collection = quotes) {
  const app = express();
  app.use(express.static(publicDir));
  app.get('/about', (request, response) => {
    response.sendFile(path.join(publicDir, 'about.html'));
  });
  app.get('/api/status', (request, response) => {
    response.json({ status: 'ok', app: 'quote-generator' });
  });
  app.get('/api/status/:component', (request, response) => {
    const { component } = request.params;
    if (component !== 'server') {
      return response.status(404).json({ error: 'Unknown component' });
    }
    response.json({ status: 'ok', app: 'quote-generator', component });
  });
  app.get('/api/quote', (request, response) => {
    const params = new URL(request.originalUrl, 'http://localhost').searchParams;
    const [status, body] = apiResult(params, collection);
    response.set('Cache-Control', 'no-store').status(status).json(body);
  });
  app.get('/quotes.json', (request, response) => response.json(collection));
  return createServer(app);
}

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000);
  const host = '127.0.0.1';
  const server = createQuoteServer();
  server.listen(port, host, () => {
    console.log('Генератор цитат: http://' + host + ':' + server.address().port);
  });
}

module.exports = { createQuoteServer };
