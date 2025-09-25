// api/index.js
const jsonServer = require('json-server');
const path = require('path');

const server = jsonServer.create();
const router = jsonServer.router(path.join(process.cwd(), 'db.json')); // db.json in repo root
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Optional: add small delay for testing
// server.use((req, res, next) => setTimeout(next, 50));

server.use(router);

// Export the function for Vercel
module.exports = (req, res) => {
  server(req, res);
};
