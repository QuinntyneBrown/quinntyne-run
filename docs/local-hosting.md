# Local hosting

The app is installed on the owner's Mac at <https://run.local>, in the same way as Tutti at <https://tutti.local>.

| Command | Purpose |
| --- | --- |
| `npm run deploy:local` | Install or update from the last commit. Add `-- --force` to deploy the same commit again |
| `npm run remove:local` | Take it off this Mac |

After the first install, each commit, merge or rebase on `main` redeploys in the background. Uncommitted changes are never deployed. Set `QUINNTYNE_RUN_NO_DEPLOY=1` to skip it once. The log is `~/Library/Logs/Quinntyne Run/deploy.log`.

## What is installed

- **The build:** `~/Library/Application Support/Quinntyne Run/wwwroot`, with the commit in `version.txt`.
- **The name:** the launch agent `local.quinntyne-run.mdns` points `run.local` at this computer.
- **The certificate:** `run.local.pem` in Tutti's `tls` folder, signed by Tutti's local authority, which this Mac already trusts.
- **The route:** a marked block in the gateway that owns port 443, `~/Library/Application Support/Baton/gateway.mjs`. It loads `route.mjs`, which reads the build from disk.

The gateway also serves Tutti, so it restarts only when the route or certificate changes, not on each deploy. The previous file is kept as `gateway.before.mjs` beside the build.

Race results are kept by the browser for each address, so results from `localhost` do not appear at `run.local`.
