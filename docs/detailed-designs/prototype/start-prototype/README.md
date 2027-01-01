# Start a prototype

## Overview

A prototype is a new game project made from this repository's kit. Starting one gives a Git repository with the skills, issue tracker, checks and a starter game that is already installed at its own local address.

The **kit** is the set of files that every prototype begins with. The script runs on macOS, where the installer and the shared gateway are.

## Description

- [`create.mjs`](../../../../prototype/create.mjs) takes `--name`, `--title`, `--idea`, `--visibility` (`private` by default), `projects` (`~/projects` by default) and `no-install`.
- `stop` ends it before anything is made on a bad name or title (lowercase words or letters, digits and spaces, up to 40 characters), an unknown visibility, a missing idea file or, with a GitHub repository, no sign-in.
- On a first run it refuses an existing folder, installed app title, `.local` address or GitHub repository.
- `prototype.json` inside `.git` records the idea and the start time. A second run with the same idea resumes.
- The first commit copies the installer, hooks, issue viewer and skills, overlays [`starter`](../../../../prototype/starter/README.md), rewrites names, writes the idea to `docs/idea.md`, builds and commits.
- With a visibility of `private` or `public` it creates the repository with `gh`, pushes and checks the pushed commit with `git ls-remote`. With `none` the code stays on the computer.
- `scripts/deploy-local` installs it at `https://<name>.local`.

### Mocks

No mock applies: the feature has no screen.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-049`](../../../specs/L2.md#l2-049-start-a-prototype) | `L1-014` | The first step of the workflow is a script that makes the project. |

## Diagrams

### System context

The script makes a project and, if asked, a GitHub repository.

![System context for start a prototype](diagrams/c4-context.png)

### Containers

The kit is copied into a new folder, which is then built and installed.

![Containers for start a prototype](diagrams/c4-container.png)

### Components

The script runs as a sequence of guarded stages.

![Components for start a prototype](diagrams/c4-component.png)

### Structure

The script is a module of options and helper functions, with no classes.

![Structure for start a prototype](diagrams/class-structure.png)

### Behaviour — create a prototype

All checks run before anything is made.

![Behaviour — create a prototype for start a prototype](diagrams/sequence-create.png)

### Behaviour — resume a stopped run

The stored idea decides whether a run may continue.

![Behaviour — resume a stopped run for start a prototype](diagrams/sequence-resume.png)
