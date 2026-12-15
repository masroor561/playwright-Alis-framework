# ADR 0003: CI starts its own copy of the application

**Status:** Accepted

## Context
The first CI setup tested the public Toolshop site. Runs failed because the site served a bot check to GitHub's cloud runners, so the login form never appeared.

## Decision
The workflow checks out the Toolshop project, starts it with Docker Compose, seeds the database, waits until the UI and API respond, and then runs the tests against localhost.

## Consequences
- Runs are independent of a third-party site's availability and protections.
- The environment is reproducible by anyone who clones the repo.
- CI takes longer (images, startup, seeding) and depends on Toolshop's setup steps, which may change.
- Toolshop's license allows private, non-commercial use; this repo does not redistribute the application.