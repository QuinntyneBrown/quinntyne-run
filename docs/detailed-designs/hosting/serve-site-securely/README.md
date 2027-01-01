# Serve the site securely

## Overview

The app is installed on the owner's computer and opens at `https://run.local`. This feature is the code that answers those requests. It serves only the built files, only to the same computer and only under that name.

A **gateway** is the HTTPS server on the Mac that already serves Tutti, another app of the owner, on port 443. **SNI** is the host name that a browser gives while it opens a secure connection. A **content security policy** is a response header that limits what a page may load.

## Description

- [`route.mjs`](../../../../scripts/lib/route.mjs) exports `routeQuinntyneRun`. It returns false when neither the SNI name nor the `Host` header is `run.local`, so the gateway goes on to its other sites.
- It answers 421 unless both names are `run.local` and the address is in `LOCAL`, and 405 to anything but GET and HEAD.
- `serve` reads from `wwwroot` beside the script. It answers 404 for a path outside that folder, a file type that is not in `TYPES`, a bad path or a missing file.
- Each served file carries the content security policy, `X-Content-Type-Options` set to `nosniff` and a referrer policy that lets YouTube see the origin. Files under `/assets/` have a hash in their name and are kept for a year. Others are `no-cache`.
- [`serve-windows.mjs`](../../../../scripts/lib/serve-windows.mjs) is the server on Windows. It listens on `127.0.0.2`, port 443, answers 421 to any other name, and redirects port 80 to HTTPS.

`TYPES` lists every kind of file the app has: page, script, style, pictures, fonts and the 3D world. A new kind needs adding there, or it answers 404.

### Mocks

No mock applies: the feature has no screen.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-043`](../../../specs/L2.md#l2-043-the-installed-site-is-closed-to-others) | `L1-012` | The server answers only this computer, only for its own name and only with the app's files. |

## Diagrams

### System context

The owner opens the site. YouTube is the one outside origin that the policy allows.

![System context for Serve the site securely](diagrams/c4-context.png)

### Containers

One Node process answers from the files of the last deploy.

![Containers for Serve the site securely](diagrams/c4-container.png)

### Components

Both systems use the same route. Only the outer server differs.

![Components for Serve the site securely](diagrams/c4-component.png)

### Class structure

The route module holds every rule and every header.

![Class structure for Serve the site securely](diagrams/class-structure.png)

### Behaviour — serve a request

Each check ends the request before any file is read.

![Behaviour — serve a request for Serve the site securely](diagrams/sequence-request.png)
