# Browse the issues

## Overview

Work on Quinntyne Run is tracked as numbered Markdown files in `docs/issues/`, not in an external tracker. An **issue** is one such file with a title, a status line and a checklist.

The **issues viewer** is a small web page over those files. It runs on the owner's computer only, and gives out nothing but Markdown from `docs/` and its own page and styles.

## Description

- **`server.mjs`** ([server.mjs](../../../../tools/issues-viewer/server.mjs)) — run by `npm run issues`. It listens on `127.0.0.1`, port 4321 or `PORT`, and needs Node alone. `createServer` mounts the handler.
- **`createIssuesViewerHandler`** ([issues-viewer-handler.mjs](../../../../tools/issues-viewer/issues-viewer-handler.mjs)) — answers GET and HEAD only, otherwise 405. It serves the page, `/api/issues`, `/api/doc`, `/api/events`, a health path and design-system style sheets.
- **`listIssues`** and **`parseIssueMeta`** — read the numbered files in `docs/issues/`, without `TEMPLATE.md`: number, title, status, journey, effort and ticked boxes. The folder's `README.md` is listed as an overview.
- **`resolveContained`** — `/api/doc` accepts only a `.md` path that stays inside `docs/`, also after symbolic links are followed. Anything else is 400.
- **Change events** — `docs/` is watched while a page is connected. A change is sent on `/api/events` after 150 ms of quiet.
- **`index.html`** ([index.html](../../../../tools/issues-viewer/index.html)) — the page: list, search, open or completed filter, formatted or raw view, links between documents. `renderMarkdown` escapes HTML, so it shows as text. Opened from disk, it reads a chosen folder instead of the server.

The viewer does not draw images: an image in Markdown shows as a label. The diagrams of these designs therefore do not appear in it.

### Mocks

No mock applies: the viewer is not part of the product screens.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-050`](../../../specs/L2.md#l2-050-browse-the-issues) | `L1-015` | The issues viewer is a small web page over the files in `docs/issues/`. |
| [`L2-051`](../../../specs/L2.md#l2-051-the-viewer-reads-only-the-docs) | `L1-015` | The viewer serves the repository, so it gives out no more than it must. |

## Diagrams

### System context

The owner browses the issues that live in the repository.

![C4 system context: Browse the issues](diagrams/c4-context.png)

### Containers

A page and a small Node server read `docs/`.

![C4 container view: Browse the issues](diagrams/c4-container.png)

### Components

The handler routes each request to a narrow function.

![C4 component view: Browse the issues](diagrams/c4-component.png)

### Class structure

The handler module builds the issue records.

![Class diagram: Browse the issues](diagrams/class-structure.png)

### Behaviour — list and filter

The same page also works with no server.

![Sequence: list the issues](diagrams/sequence-list.png)

### Behaviour — open a document

Paths are contained before anything is read.

![Sequence: open a document](diagrams/sequence-open.png)

### Behaviour — live refresh

A file change reaches the open page.

![Sequence: refresh on change](diagrams/sequence-refresh.png)
