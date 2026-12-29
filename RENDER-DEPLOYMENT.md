# Render deployment

The source is configured for a Node.js web service. No Render resource was created or changed.

1. Complete the launch requirements and obtain explicit public deployment authorization.
2. Put this project and `package-lock.json` in the intended GitHub, GitLab or Bitbucket repository.
3. Create a Render Blueprint from `render.yaml`, or a Node web service with the same settings.
4. Use `npm ci && npm run build` for the build command and `npm start` for the start command.
5. Use `/api/health` for the health check. It returns `{"status":"ok","service":"QuoteRatePilot"}` and an `X-Robots-Tag: noindex, nofollow` header. `/api/health/` also works.
6. Set the public site name and URL to the values in `.env.example`. Set `CONTACT_EMAIL` to a real monitored address. Provider variables have the supplied defaults; override only with approved destinations.
7. Render supplies `PORT`. The start command binds `0.0.0.0`; no persistent disk or database is needed.
8. Verify the assigned subdomain is actually `quoteratepilots.onrender.com`. If it is unavailable, resolve the domain before launch and update the configuration; do not publish incorrect canonicals.
9. Repeat the route, health, metadata, link and analytics checks against the live service. Check build/runtime logs and the four external mappings without submitting test leads.

Node 24.x is pinned in `package.json`; the Blueprint selects 24.24.0, the locally verified version. Public environment values are compiled into the client bundle and require a rebuild when changed. `CONTACT_EMAIL` appears in static HTML and also requires a rebuild.

The Blueprint enables deploys on each commit to the linked branch. Initial Blueprint creation itself deploys, so perform it only after authorization. No plan is hardcoded; choose an available service plan appropriate for the site's measured workload. Free service sleep behavior and cold starts, where applicable to the chosen plan, can affect real performance. The code reduces build workers to two and statically generates educational pages.

The Blueprint structure was prepared using [Render's current reference](https://render.com/docs/blueprint-spec). Validate with the current schema and, if available, `render blueprints validate render.yaml` before creating the service. No claim of a successful hosted deployment is made by a passing local build.
