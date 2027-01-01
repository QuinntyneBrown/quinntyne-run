# Deploy a commit

## Overview

Once the app is installed at `https://run.local`, this feature updates it. What is installed is always a known Git commit, and each commit on `main` deploys itself.

A **Git hook** is a script that Git runs after an action such as a commit. A **stage** is a temporary folder in which the commit is built, away from the files being edited.

## Description

- [`deploy-local`](../../../../scripts/deploy-local) and [`deploy-local.ps1`](../../../../scripts/deploy-local.ps1) read the last commit with `git rev-parse HEAD`. Unless forced, they stop when `https://run.local/version.txt` already holds it.
- One deploy runs at a time, by a file lock on the Mac and a named mutex on Windows.
- `git archive` unpacks the commit into the stage, and `npm run build` checks the types and builds there. A failure ends the script before the installed build is replaced.
- The commit id is written to `version.txt`, and the new build takes the place of `wwwroot`.
- The script then asks for `version.txt` up to 30 times and fails when the commit never appears.
- The installer sets `core.hooksPath` to `.githooks`. `post-commit`, `post-merge` and `post-rewrite` call [`deploy-background.sh`](../../../../scripts/lib/deploy-background.sh).
- `deploy-background.sh` does nothing unless the app is installed, the branch is `main`, no rebase is under way and `QUINNTYNE_RUN_NO_DEPLOY` is not 1. It starts `deploy.mjs` in the background, logs to `deploy.log` and always exits 0.

Open point: the stage links to the repository's `node_modules`. The source is exactly the commit, but the dependencies are those of the working folder.

### Mocks

No mock applies: the feature has no screen.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-045`](../../../specs/L2.md#l2-045-deploy-exactly-a-commit) | `L1-013` | What is installed is always a known commit. |
| [`L2-046`](../../../specs/L2.md#l2-046-deploy-itself) | `L1-013` | Git hooks keep the installed app up to date. |

## Diagrams

### System context

A commit is all that the owner does. The rest follows from the hook.

![System context for Deploy a commit](diagrams/c4-context.png)

### Containers

The script builds from the repository and replaces only the installed files.

![Containers for Deploy a commit](diagrams/c4-container.png)

### Components

The hooks share one script that decides whether to deploy.

![Components for Deploy a commit](diagrams/c4-component.png)

### Class structure

The scripts form a single chain from hook to install.

![Class structure for Deploy a commit](diagrams/class-structure.png)

### Behaviour — deploy after a commit

The Git command never waits for, or fails because of, the deploy.

![Behaviour — deploy after a commit for Deploy a commit](diagrams/sequence-automatic.png)

### Behaviour — build and install

The installed build changes only after a good build.

![Behaviour — build and install for Deploy a commit](diagrams/sequence-deploy.png)
