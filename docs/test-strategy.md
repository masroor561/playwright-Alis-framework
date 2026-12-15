# Test Strategy

## Scope
Functional UI and API testing of the Toolshop demo app (product catalog, login, favorites).

## Test layers
| Layer | Purpose | Location |
|---|---|---|
| API | Contract checks (zod schemas) and data rules that span all pages, such as sort order | `tests/api` |
| UI (E2E) | What a user sees and does: login, catalog sorting, favorites | `tests/e2e` |
| Mocked UI | States that are hard to produce with real data: empty list, server error | `tests/e2e/mocking.spec.ts` |

## What we automate
- Critical user paths and anything that has broken before.
- Rules that are cheap to check at the API level, and checked there rather than in the browser.

## What we do not automate (yet)
- Visual appearance (no screenshot comparison).
- Performance and load.
- Cross-browser coverage beyond Chromium.

## Test data
- Tests do not depend on data they did not create or verify.
- Setup goes through the API (fast, stable); the UI is used to verify what a user sees.
- Tests that change shared state (favorites) clear it first.

## Environments
- Local and CI both run against a self-hosted copy of Toolshop in Docker, so runs are reproducible.
- Configuration comes from environment variables and is validated at startup.

## Reliability rules
- No fixed sleeps. Wait for a real condition, using retrying assertions.
- Tests are independent and can run in parallel. Shared-state tests are the exception and are noted.

## Known gaps
- CO2-rating sort order is not verified yet.
- Sort checks in the UI cover the first page of results only. Full ordering is checked through the API.