# ADR 0001: Validate configuration with zod

**Status:** Accepted

## Context
Tests read their settings (URLs, credentials) from environment variables. A missing or malformed value used to surface late, as a confusing error inside a test.

## Decision
Parse and validate the variables once at startup with a zod schema (`src/config/env.ts`).

## Consequences
- A bad configuration stops the run immediately and names the variable that is wrong.
- Code gets typed values instead of `string | undefined`.
- Adding a setting means updating the schema, which is a small extra step.