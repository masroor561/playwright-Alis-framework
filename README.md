# Playwright Test Framework

![Playwright Tests](https://github.com/masroor561/playwright-Alis-framework/actions/workflows/playwright.yml/badge.svg)

A Playwright + TypeScript test framework for the [Practice Software Testing (Toolshop)](https://github.com/testsmith-io/practice-software-testing) demo app. It covers UI and API testing, and its CI pipeline runs the suite against its own Dockerized copy of the app.

## What it demonstrates

- Layered structure: config, fixtures, page objects, API clients, tests
- Typed, validated configuration (zod) that fails fast with a clear message
- Login once, reuse the session (`storageState`)
- API contract checks with zod response schemas
- Data-driven UI tests that read their inputs from the page
- Network mocking for states that are hard to produce with real data
- API-seeded UI tests (API + UI hybrid)
- A custom reporter with a run summary on GitHub
- CI that starts the app in Docker, seeds it, and runs the suite

## Project structure

```
.github/workflows/   CI pipeline
docs/                test strategy and architecture decision records (ADRs)
src/
  api/               typed API clients and zod response schemas
  config/            validated environment config
  fixtures/          custom fixtures (page objects, API clients)
  pages/             page objects
  reporters/         custom summary reporter
tests/
  api/               API tests
  e2e/               UI tests (login, catalog sorting, mocking, favorites)
  auth.setup.ts      logs in once and saves the session
playwright.config.ts
```

## Run it locally

**1. Start the application** (needs Docker Desktop)

```bash
git clone https://github.com/testsmith-io/practice-software-testing
cd practice-software-testing
docker compose up -d
docker compose run --rm composer
docker compose exec laravel-api php artisan migrate:fresh --seed
```

The UI is then at http://localhost:4200 and the API at http://localhost:8091. If a step fails, see the troubleshooting section below or the Toolshop project's own README, since its setup may change.

**2. Run the tests**

```bash
npm ci
npx playwright install chromium
cp .env.example .env      # on Windows: copy .env.example .env
npx playwright test
```

`.env.example` shows the variables you need:

```
BASE_URL=http://localhost:4200
API_URL=http://localhost:8091
TEST_USER_EMAIL=customer@practicesoftwaretesting.com
TEST_USER_PASSWORD=welcome01
```

Open the HTML report with `npx playwright show-report`. Each run also writes `reports/summary.json`.

## Design decisions

- **Config validated with zod.** A missing or malformed variable stops the run immediately and names the problem, instead of failing halfway through a test.
- **`storageState` for login.** A setup project logs in once and every test starts authenticated, which is faster and keeps tests short.
- **Page objects and fixtures.** Selectors live in one place, and tests read like user steps.
- **Retrying assertions instead of fixed waits.** The sort test uses `expect(...).toPass()`, so it waits for the page to actually change instead of sleeping.
- **API checks for what the UI can't cover.** The UI sort test checks the first page of results only, so the API test verifies ordering across all pages.
- **Network mocking.** `page.route` tests UI states that are hard to produce with real data, such as empty results and server errors.
- **API-seeded UI tests.** Test data (for example a favorite) is created through the API, then verified in the UI. Setup is fast and stable.
- **Custom reporter.** `src/reporters/summary-reporter.ts` prints a one-line result, writes `reports/summary.json`, and adds a summary table (slowest tests, flaky count) to each GitHub Actions run.
- **CI runs its own copy of the app.** The public demo site blocks requests from cloud runners, so the workflow starts Toolshop in Docker and tests against `localhost`.
- **Multi-tab handling.** `src/utils/tabs.ts` provides helpers to open tabs, pick the Nth tab, find a tab by URL, and capture tabs opened by the page. In Playwright, each tab is its own `Page`, so "switching" means using a different reference.
- **Scrolling.** Playwright scrolls to elements automatically before actions. Explicit scroll helpers and `toBeInViewport()` cover viewport assertions and scroll-position checks.

## Documentation

- [Test strategy](docs/test-strategy.md)
- Decisions: [config validation](docs/adr/0001-validate-config-with-zod.md), [session reuse](docs/adr/0002-reuse-login-session.md), [CI environment](docs/adr/0003-ci-runs-its-own-app.md)

## Troubleshooting the local app

If `http://localhost:8091/products` returns a 500 error, rebuild the API from the Toolshop folder:

```bash
docker compose down -v
docker compose up -d
# wait about 30 seconds
docker compose exec -u root laravel-api sh -c "rm -rf /var/www/vendor/* && cd /var/www && composer install --no-plugins --no-interaction --prefer-dist"
docker compose exec -u root laravel-api sh -c "mkdir -p /var/www/storage/logs /var/www/bootstrap/cache && chmod -R 777 /var/www/storage /var/www/bootstrap/cache"
docker compose exec laravel-api php artisan optimize:clear
docker compose exec laravel-api php artisan migrate:fresh --seed
```

Check that the API is ready before running tests: `curl -i http://localhost:8091/products` should return `200`.

## Notes

Toolshop is a separate project with its own license terms, which allow private, non-commercial use. This repo contains only the tests and does not redistribute the application.