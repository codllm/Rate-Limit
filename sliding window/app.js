const express = require('express');
const rateLimiter = require('./middleware/rateLimiter');
const app = express();

app.use(express.json());
app.use(rateLimiter({ maximumRequests: 50, windowMs: 60_000 }));

app.get('/', (req, res) => {
  res.json({ message: 'Request allowed' });
});

app.get('/health', (req, res) => res.json({ ok: true }));

app.get('/api/data', (req, res) => {
  res.json({ data: 'Private API response' });
});

module.exports = app;
