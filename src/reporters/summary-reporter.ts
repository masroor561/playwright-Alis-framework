import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import type { FullConfig, FullResult, Reporter, Suite } from '@playwright/test/reporter';

export default class SummaryReporter implements Reporter {
  private suite!: Suite;

  onBegin(_config: FullConfig, suite: Suite): void {
    this.suite = suite;
  }

  onEnd(result: FullResult): void {
    const tests = this.suite.allTests().map((t) => ({
      title: t.titlePath().filter(Boolean).join(' › '),
      outcome: t.outcome(), // expected | unexpected | flaky | skipped
      attempts: t.results.length,
      durationMs: t.results.reduce((sum, r) => sum + r.duration, 0),
    }));

    const count = (outcome: string) => tests.filter((t) => t.outcome === outcome).length;
    const summary = {
      status: result.status,
      durationMs: result.duration,
      passed: count('expected'),
      failed: count('unexpected'),
      flaky: count('flaky'),
      skipped: count('skipped'),
      tests,
    };

    // 1. JSON file for other tools
    mkdirSync('reports', { recursive: true });
    writeFileSync('reports/summary.json', JSON.stringify(summary, null, 2));

    // 2. One-line summary in the terminal
    const seconds = (result.duration / 1000).toFixed(1);
    console.log(
      `\nSummary: ${summary.passed} passed, ${summary.failed} failed, ` +
        `${summary.flaky} flaky, ${summary.skipped} skipped in ${seconds}s`,
    );

    // 3. Table on the GitHub run page (only exists when running in Actions)
    if (process.env.GITHUB_STEP_SUMMARY) {
      const slowest = [...tests].sort((a, b) => b.durationMs - a.durationMs).slice(0, 5);
      const lines = [
        '## Test summary',
        `| Passed | Failed | Flaky | Skipped | Duration |`,
        `|---|---|---|---|---|`,
        `| ${summary.passed} | ${summary.failed} | ${summary.flaky} | ${summary.skipped} | ${seconds}s |`,
        '',
        '### Slowest tests',
        ...slowest.map((t) => `- ${t.title}: ${(t.durationMs / 1000).toFixed(1)}s`),
        '',
      ];
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n'));
    }
  }
}