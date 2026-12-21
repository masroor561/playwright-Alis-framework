import type { BrowserContext, Page } from '@playwright/test';

/** Opens one new tab per URL and returns those tabs in order. */
export async function openTabs(context: BrowserContext, urls: string[]): Promise<Page[]> {
  const tabs: Page[] = [];
  for (const url of urls) {
    const tab = await context.newPage();
    await tab.goto(url);
    tabs.push(tab);
  }
  return tabs;
}

/** Returns the Nth open tab (1-based). Order is the order tabs were created. */
export function getTab(context: BrowserContext, position: number): Page {
  const tab = context.pages()[position - 1];
  if (!tab) {
    throw new Error(`Tab ${position} not found, only ${context.pages().length} tab(s) open`);
  }
  return tab;
}

/** Returns the open tab whose URL contains the given text. Safer than a position. */
export function findTab(context: BrowserContext, urlPart: string): Page {
  const tab = context.pages().find((p) => p.url().includes(urlPart));
  if (!tab) throw new Error(`No open tab with a URL containing "${urlPart}"`);
  return tab;
}

/** Runs an action that opens a new tab (for example a click) and returns that tab. */
export async function waitForNewTab(
  context: BrowserContext,
  trigger: () => Promise<void>,
): Promise<Page> {
  // Start listening BEFORE the action, or a fast popup can be missed.
  const [newTab] = await Promise.all([context.waitForEvent('page'), trigger()]);
  await newTab.waitForLoadState();
  return newTab;
}