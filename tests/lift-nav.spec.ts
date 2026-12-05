import { test, expect, type Page } from "@playwright/test";

async function load(page: Page, width = 390) {
  await page.setViewportSize({ width, height: 800 });
  await page.goto("/");
  await page.waitForTimeout(1200);
}

/** Scroll a section to the top of the viewport (through Lenis when it runs). */
async function scrollToSection(page: Page, id: string) {
  await page.evaluate((id) => {
    const el = document.getElementById(id)!;
    const y = el.getBoundingClientRect().top + scrollY - 80;
    const l = (window as unknown as { __lenis?: { scrollTo: (y: number, o: object) => void } }).__lenis;
    if (l) l.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  }, id);
  await page.waitForTimeout(600);
}

/**
 * Tap the call button by coordinates: Playwright's own click scrolls a sticky element "into view"
 * from its static position first (a ~400px jump a real tap never makes).
 */
async function tapCall(page: Page) {
  const b = (await page.locator(".lift-call").boundingBox())!;
  await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
}

const noSideScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

test("call button tracks the chapter, the lift rides to a floor", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await load(page);
  const btn = page.locator(".lift-call");
  await expect(btn).toHaveAttribute("aria-label", "Open menu");
  await expect(btn).toHaveText("");

  await scrollToSection(page, "skills");
  await expect(btn).toHaveText("II");
  await expect(btn).toHaveAttribute("aria-label", "Open menu, current chapter II");

  await tapCall(page);
  const lift = page.locator("#liftNav");
  await expect(lift).toBeVisible();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(btn).toHaveAttribute("aria-label", "Close menu");
  // the bar (and its ✕) stays on screen while the page is scroll-locked
  const top = (await btn.boundingBox())!.y;
  expect(top).toBeGreaterThanOrEqual(0);
  expect(top).toBeLessThan(60);
  await expect(lift.getByRole("link")).toHaveCount(6);
  const current = lift.getByRole("link", { name: "Chapter II, The Stack, Skills" });
  await expect(current).toHaveAttribute("aria-current", "true");
  await expect(current).toContainText("On file");
  await expect(current).toBeFocused();
  await expect(page.locator("main")).toHaveJSProperty("inert", true);

  // focus stays inside the dialog + call button
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement?.closest("#liftNav, .lift-call"))).toBe(true);
  }

  await page.waitForTimeout(700); // doors fully open
  await lift.getByRole("link", { name: /The Case Files/ }).click();
  await expect(lift).toHaveCount(0, { timeout: 4000 });
  await expect
    .poll(() => page.evaluate(() => Math.abs(document.getElementById("projects")!.getBoundingClientRect().top)), { timeout: 5000 })
    .toBeLessThan(140);
  expect(await page.evaluate(() => location.hash)).toBe("#projects");
  await expect(btn).toHaveText("III");
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("main")).toHaveJSProperty("inert", false);
  expect(await noSideScroll(page)).toBeLessThanOrEqual(0);
  expect(errors.filter((e) => /hydrat/i.test(e))).toEqual([]);
});

test("Esc closes the lift and refocuses the call button", async ({ page }) => {
  await load(page);
  const btn = page.locator(".lift-call");
  await tapCall(page);
  const lift = page.locator("#liftNav");
  await expect(lift).toBeVisible();
  // in the hero, focus lands on chapter I
  await expect(lift.getByRole("link", { name: /Chapter I, git init/ })).toBeFocused();
  await page.waitForTimeout(800);
  await page.keyboard.press("Escape");
  await expect(lift).toHaveCount(0, { timeout: 3000 });
  await expect(btn).toBeFocused();
  await expect(btn).toHaveAttribute("aria-expanded", "false");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("lift shows instantly and still navigates", async ({ page }) => {
    await load(page);
    await tapCall(page);
    const lift = page.locator("#liftNav");
    expect(await lift.evaluate((e) => getComputedStyle(e).opacity)).toBe("1");
    await expect(page.locator(".lift-door").first()).toBeHidden();
    await lift.getByRole("link", { name: /The Case Files/ }).click();
    await expect(lift).toHaveCount(0);
    await expect
      .poll(() => page.evaluate(() => Math.abs(document.getElementById("projects")!.getBoundingClientRect().top)), { timeout: 3000 })
      .toBeLessThan(140);
    await expect(page.locator(".lift-call")).toHaveText("III");
  });
});

test("desktop ≥861px: links unchanged, the lift never mounts", async ({ page }) => {
  for (const w of [861, 1440]) {
    await load(page, w);
    await expect(page.locator(".lift-call")).toHaveCount(0);
    await expect(page.locator("#liftNav")).toHaveCount(0);
  }
  await expect(page.locator(".links")).toBeVisible();
});
