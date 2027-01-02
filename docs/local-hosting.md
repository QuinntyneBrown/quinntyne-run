# Local hosting

The app is installed on the owner's Mac or Windows computer at <https://run.local>, in the same way as Tutti at <https://tutti.local>. Tutti must be installed first.

| Command | Purpose |
| --- | --- |
| `npm run deploy:local` | Install or update from the last commit. Add `-- --force` to deploy the same commit again |
| `npm run remove:local` | Take it off this computer |

After the first install, each commit, merge or rebase on `main` redeploys in the background. Uncommitted changes are never deployed. Set `QUINNTYNE_RUN_NO_DEPLOY=1` to skip it once. The log is `~/Library/Logs/Quinntyne Run/deploy.log`, or `%LOCALAPPDATA%\Quinntyne Run\deploy.log` on Windows.

## What is installed on a Mac

- **The build:** `~/Library/Application Support/Quinntyne Run/wwwroot`, with the commit in `version.txt`.
- **The name:** the launch agent `local.quinntyne-run.mdns` points `run.local` at this computer.
- **The certificate:** `run.local.pem` in Tutti's `tls` folder, signed by Tutti's local authority, which this Mac already trusts.
- **The route:** a marked block in the gateway that owns port 443, `~/Library/Application Support/Baton/gateway.mjs`. It loads `route.mjs`, which reads the build from disk.

The gateway also serves Tutti, so it restarts only when the route or certificate changes, not on each deploy. The previous file is kept as `gateway.before.mjs` beside the build.

## What is installed on Windows

Everything is in `%LOCALAPPDATA%\Quinntyne Run`. It needs PowerShell 7. Windows asks for an administrator once, to change the hosts file.

- **The build:** `wwwroot`, with the commit in `version.txt`.
- **The name:** a line in the hosts file points `run.local` at `127.0.0.2`, which is also this computer.
- **The certificate:** `tls\run.local.pem`, signed by Tutti's local authority, which this computer already trusts.
- **The server:** the scheduled task `Quinntyne Run` runs `serve-windows.mjs` from sign-in. A deploy replaces it when its files change, or when it does not serve a file of each kind in the build. Tutti's gateway keeps `127.0.0.1` and is not changed.

## Results

Race results are kept by the browser for each address, so results from `localhost` do not appear at `run.local`.
