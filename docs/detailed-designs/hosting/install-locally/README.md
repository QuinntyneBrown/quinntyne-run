# Install at run.local

## Overview

This feature puts the app on the owner's Mac or Windows computer at `https://run.local`, so that it opens without starting anything, and takes it off again.

Tutti is another app of the owner. Its **local certificate authority** is a certificate that the computer already trusts and that can sign certificates for local names. The **gateway** is Tutti's HTTPS server on the Mac, shared with other sites. The **hosts file** maps names to addresses on Windows.

## Description

- `npm run deploy:local` and `npm run remove:local` run [`deploy.mjs`](../../../../scripts/lib/deploy.mjs), which starts [`deploy-local`](../../../../scripts/deploy-local) on a Mac or [`deploy-local.ps1`](../../../../scripts/deploy-local.ps1) on Windows.
- Both stop at once when Tutti's authority or gateway is missing.
- Both make a certificate when there is none or fewer than 30 days are left. The Mac uses `ensure_local_cert` from Tutti. Windows uses `Update-Certificate`, which also checks the signer.
- On the Mac a launch agent, `local.quinntyne-run.mdns`, announces the name with `dns-sd`. `change_gateway` adds the route to the shared gateway with [`gateway-route.mjs`](../../../../scripts/lib/gateway-route.mjs).
- `gateway-route.mjs` inserts a marked block and one call. It exits without writing unless each anchor line occurs once. The block loads the route inside `try`, so a broken route leaves the other sites working.
- `change_gateway` restarts the gateway only when the file, `route.mjs` or the certificate changed. It notes which sites answered before, and puts the file back and fails when one stops answering.
- On Windows the scheduled task `Quinntyne Run` runs `serve-windows.mjs` from sign-in. `Invoke-Elevated` asks for an administrator to edit the hosts file. Tutti's gateway is not touched.
- Removal deletes the build, name, certificate and the route or server.

### Mocks

No mock applies: the feature has no screen.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-044`](../../../specs/L2.md#l2-044-install-at-httpsrunlocal) | `L1-013` | Tutti must be installed first, because its local certificate authority signs the certificate. |
| [`L2-047`](../../../specs/L2.md#l2-047-good-neighbours-on-the-gateway) | `L1-013` | On the Mac the app shares the HTTPS gateway with Tutti and other sites. On Windows it has a server of its own on `127.0.0.2`. |

## Diagrams

### System context

The installer depends on Tutti for trust, and on the operating system to start the app.

![System context for Install at run.local](diagrams/c4-context.png)

### Containers

The installer writes the app folder, and a server serves it.

![Containers for Install at run.local](diagrams/c4-container.png)

### Components

One entry point chooses the script for the platform.

![Components for Install at run.local](diagrams/c4-component.png)

### Class structure

Only the Mac script edits a shared file.

![Class structure for Install at run.local](diagrams/class-structure.png)

### Behaviour — install on a mac

The shared gateway is restarted only when needed, and is put back on failure.

![Behaviour — install on a mac for Install at run.local](diagrams/sequence-install-mac.png)

### Behaviour — install on windows

Windows has its own server, so no shared file changes (L2-047).

![Behaviour — install on windows for Install at run.local](diagrams/sequence-install-windows.png)

### Behaviour — remove

Removal undoes what the install added.

![Behaviour — remove for Install at run.local](diagrams/sequence-remove.png)
