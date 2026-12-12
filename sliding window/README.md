# Per-user sliding-window rate limiter

## Run

```bash
npm install
npm start
```

The server runs on `http://localhost:3000`.

The limit is **5 requests per user in 60 seconds**. Send a user ID while testing:

```bash
curl -H "X-User-ID: alice" http://localhost:3000/api/data
```

Every user has a separate window. After the fifth request, that user receives
HTTP `429`. Another user is still allowed to make requests.

Run the test:

```bash
npm test
```

The demo uses memory, so counters reset when the server restarts. For multiple
Node servers, use a shared store such as Redis.
