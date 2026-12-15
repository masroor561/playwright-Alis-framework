# ADR 0002: Log in once and reuse the session

**Status:** Accepted

## Context
Most tests need an authenticated user. Logging in through the UI in every test is slow and adds a failure point to each one.

## Decision
A setup project (`tests/auth.setup.ts`) logs in once and saves the session with Playwright's `storageState`. Other tests start already authenticated. Tests that need a logged-out user clear the state explicitly.

## Consequences
- Faster, shorter tests.
- The session file is git-ignored, since it contains tokens.
- Login behavior itself is still tested, in its own spec, without the saved session.