const assert = require('node:assert');
const rateLimiter = require('../middleware/rateLimiter');

const limit = rateLimiter({ maximumRequests: 2, windowMs: 60_000 });

function request(userId) {
  let status = 200;
  const req = { ip: '127.0.0.1', user: { id: userId }, get: () => undefined };
  const res = {
    status(code) { status = code; return this; },
    json() { return this; },
  };
  limit(req, res, () => {});
  return status;
}

assert.deepStrictEqual(
  [request('alice'), request('alice'), request('alice'), request('bob')],
  [200, 200, 429, 200],
);

console.log('Rate limiter test passed');
