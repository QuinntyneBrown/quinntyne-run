# 018 — New look: fonts, colours and shared parts

**Status:** Completed · **Type:** Slice · **Journey:** n/a · **Effort:** 0.5 days

## Goal

The app carries its own typefaces and uses the colours, type and buttons of the new design, so that every screen after it can be rebuilt on them.

## Requirements

- [L2-034](../specs/L2.md) — Every screen size
- [L2-041](../specs/L2.md) — Only YouTube is contacted
- [L2-043](../specs/L2.md) — What the local site serves

## Design

- [Mocks](../mocks/index.html)
- [Detailed designs](../detailed-designs/README.md)

## Definition of done

Deferred or not applicable steps carry their reason.

- [x] 1. L2 requirements: no change. Behaviour is the same, and L2-041 and L2-043 still hold
- [x] 2. Journeys: no change yet, as no screen is finished by this alone
- [x] 3 and 4. Magic Patterns design and HTML mocks: N/A, both exist in [docs/mocks](../mocks/index.html)
- [x] 5. Design system: N/A, there is none. The tokens are in `src/styles/base.css`
- [x] 6. Detailed design: N/A, the differences are per screen and go with each screen
- [x] 7. Acceptance tests: N/A as automated tests, which this repo has none of. Checked by `npm run build` and in a browser against the mocks
- [x] 8. Requirement statuses, journeys and this issue updated; pushed to `main`

## Notes

- Part of [017](017-every-journey-in-the-new-look.md).
- The fonts are Sofia Sans and Sofia Sans Extra Condensed, in `src/fonts/` with their licences. Nothing is loaded from Google.
- Sections of the old stylesheet stay until the slice of their screen replaces them.
