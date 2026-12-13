# Health checks and keep-alive

The public health endpoints support both `GET` and `HEAD`:

- `GET /health` checks that the web process is responding. It does not contact MongoDB.
  Example: `{"status":"ok","uptime":123.4,"timestamp":"2026-12-13T16:00:00.000Z"}`
- `GET /health/db` checks the MongoDB connection and performs an admin ping.
  Example: `{"status":"ok","db":"connected","latencyMs":4}`
  When unavailable or after a 5-second timeout: HTTP 503 with
  `{"status":"error","db":"disconnected"}`.

## External monitoring

Configure two HTTP monitors with no authentication:

1. UptimeRobot or cron-job.org: `GET https://<service>.onrender.com/health` every 5 minutes.
2. A second monitor: `GET https://<service>.onrender.com/health/db` every 10 minutes.

The first monitor keeps an idle Render free web service receiving traffic; the database
monitor also checks Atlas readiness. Monitor requests need no `Origin` header.

The optional in-process MongoDB pinger is disabled by default. Set
`KEEP_ALIVE_ENABLED=true` to enable it and set `KEEP_ALIVE_INTERVAL_MINUTES` to at least
5 (default 10). An in-process timer cannot wake a Render service after it has spun down,
so an external uptime monitor is required.

## GitHub Actions backup

Optionally add the repository secret `RENDER_URL` with the service base URL and enable
the `keep-alive` workflow. GitHub scheduled runs can be delayed; this workflow is only
a backup and is not a replacement for a real uptime monitor.
