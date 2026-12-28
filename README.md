# deploy-probe

A tiny Node web app for trying out deploy platforms. `main` has no Dockerfile and
no platform config on purpose: the platform has to work out the rest.

| Branch | What should happen |
|---|---|
| `main` | Installs, builds, starts and serves |
| `broken-build` | The build fails: it imports a package that is not in `package.json` |
| `broken-start` | The build passes, then the app exits at startup because `REQUIRED_SETTING` is not set |
| `docker` | As `main`, with a Dockerfile that runs the build |
| `docker-broken-build` | As `broken-build`, with that Dockerfile |
| `docker-broken-start` | As `broken-start`, with that Dockerfile |

- `GET /` returns a page with the version and build time
- `GET /healthz` returns when the process started

It listens on `PORT`, or 3000 when that is not set.

```bash
npm ci
npm run build
npm start
```
