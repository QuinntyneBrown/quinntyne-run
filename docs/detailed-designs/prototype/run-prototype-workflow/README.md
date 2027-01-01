# Run the Prototype Development workflow

## Overview

The way that Quinntyne Run was made is repeatable for another game idea. A **workflow** is a saved set of agent steps in Tutti, the owner's local agent service at `https://tutti.local`. The Prototype Development workflow turns an idea into a playable prototype in four steps, within about an hour.

The **owner** is the person who runs the workflow. A **step** is one agent job with a prompt and a time limit.

## Description

- [`build-workflow.mjs`](../../../../prototype/build-workflow.mjs) keeps the questions (`QUESTIONS`) and the prompts (`SETUP`, `BUILD`, `FEEL`, `SCREENS`), and writes [`prototype-development.workflow.json`](../../../workflows/prototype-development.workflow.json).
- `npm run workflow:publish` runs it with `--publish`, which saves the template at `https://tutti.local`, replacing the one with the same title.
- Only the idea is required. `experience` and `name` default to `AUTO` and `visibility` to `private`.
- The steps are “Set up”, “Build the first playable”, “Get the experience right” and “Fit every screen and prove it”. The last three are told to finish by minute 30, 44 and 55. Their time limits are 28, 16 and 13 minutes, and the first step has 10.
- `unattended.limits.elapsedHours` is 0.87, so no step starts after minute 52.
- `step` wraps each later prompt with the clock rule (`npm run clock`) and a handoff that commits, deploys and checks the game.
- [Start a prototype](../start-prototype/README.md) describes the script that the first step runs. [Prototype Development](../../../prototype-development.md) is the owner's guide.

### Mocks

No mock applies: the feature has no screen.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-048`](../../../specs/L2.md#l2-048-prototype-development-workflow) | `L1-014` | A saved Tutti workflow turns a game idea into a playable prototype in four steps. |

## Diagrams

### System context

The owner answers the questions, and Tutti runs the steps.

![System context for run the prototype development workflow](diagrams/c4-context.png)

### Containers

The publisher is a Node script; the workflow file is its output.

![Containers for run the prototype development workflow](diagrams/c4-container.png)

### Components

One script holds the questions, the prompts and the publish call.

![Components for run the prototype development workflow](diagrams/c4-component.png)

### Class structure

The definition holds parameters and four cards.

![Class structure for run the prototype development workflow](diagrams/class-structure.png)

### Behaviour — publish the workflow

The earlier template of the same title is replaced.

![Behaviour — publish the workflow for run the prototype development workflow](diagrams/sequence-publish.png)

### Behaviour — run the workflow

Every step after the first ends with a commit, a deploy and a check, so a run cut short leaves a game to play.

![Behaviour — run the workflow for run the prototype development workflow](diagrams/sequence-run.png)
