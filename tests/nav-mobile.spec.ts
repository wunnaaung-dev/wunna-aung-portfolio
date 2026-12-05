import { test, expect, type Page } from "@playwright/test";

const phones = [360, 390, 414];

const overlap = (a: DOMRect, b: DOMRect) =>
  a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

async function load(page: Page, width: number) {
  await page.setViewportSize({ width, height: 800 });
  await page.goto("/");
  await page.waitForTimeout(1200);
}

for (const w of phones) {
  test(`phone nav fits one 60px row at ${w}px, no horizontal scroll`, async ({ page }) => {
    await load(page, w);
    const nav = await page.locator(".nav-in").boundingBox();
    expect(Math.round(nav!.height)).toBe(60);
    const brand = await page.locator(".brand b").boundingBox();
    const btn = await page.getByRole("button", { name: "Menu" }).boundingBox();
    expect(brand!.width).toBeGreaterThan(0);
    expect(Math.abs(brand!.y + brand!.height / 2 - (btn!.y + btn!.height / 2))).toBeLessThan(4);
    expect(btn!.width).toBeGreaterThanOrEqual(44);
    expect(btn!.height).toBeGreaterThanOrEqual(44);
    expect(btn!.x + btn!.width).toBeLessThanOrEqual(w);
    await expect(page.locator(".issue")).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("menu opens and closes by touch and keyboard, traps focus", async ({ page }) => {
  await load(page, 360);
  const btn = page.locator(".nav-menu");
  const menu = page.locator("#mobile-menu");
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(btn).toHaveText(/Close/);
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link")).toHaveCount(6);
  await expect(menu).toContainText("No. 1999");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe("hidden");

  // Tab cycles inside drawer + Close button
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press("Tab");
    const inside = await page.evaluate(
      () => !!document.activeElement?.closest("#mobile-menu, .nav-menu"),
    );
    expect(inside).toBe(true);
  }

  await page.keyboard.press("Escape");
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeHidden();
  await expect(btn).toBeFocused();

  await btn.press("Enter");
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: /Case Files/ }).click();
  await expect(menu).toBeHidden();
  await expect
    .poll(() => page.evaluate(() => Math.abs(document.getElementById("projects")!.getBoundingClientRect().top)), { timeout: 5000 })
    .toBeLessThan(140);
});

test("route chip hidden over the hero, bottom-right after it, never over the hero heading", async ({ page }) => {
  await load(page, 360);
  const pmap = page.locator(".pmap");
  await expect(pmap).toHaveCSS("visibility", "hidden");
  await page.evaluate(() => {
    const h = document.getElementById("hero")!;
    window.scrollTo(0, h.offsetTop + h.offsetHeight + 400);
  });
  await page.waitForTimeout(800);
  await expect(pmap).toHaveCSS("visibility", "visible");
  const chip = await page.locator(".pm-fold").boundingBox();
  expect(Math.round(chip!.width)).toBe(44);
  expect(Math.round(chip!.height)).toBe(56);
  expect(360 - (chip!.x + chip!.width)).toBeCloseTo(12, 0);
  // at the top of the page the chip is invisible, so it cannot cover the hero name
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  const cover = await page.evaluate(() => {
    const c = document.querySelector(".pm-fold")!.getBoundingClientRect();
    const h = document.querySelector("h1")!.getBoundingClientRect();
    return { vis: getComputedStyle(document.querySelector(".pmap")!).visibility, c: c.toJSON(), h: h.toJSON() };
  });
  expect(cover.vis === "hidden" || !overlap(cover.c as DOMRect, cover.h as DOMRect)).toBe(true);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("drawer opens instantly", async ({ page }) => {
    await load(page, 390);
    await page.locator(".nav-menu").click();
    const s = await page.locator("#mobile-menu").evaluate((e) => {
      const cs = getComputedStyle(e);
      return { op: cs.opacity, tr: cs.transform };
    });
    expect(s.op).toBe("1");
    expect(s.tr).toBe("none");
  });
});

test("desktop nav unchanged except No. text", async ({ page }) => {
  await load(page, 1440);
  await expect(page.locator(".issue > span").first()).toHaveText("No. 1999");
  await expect(page.locator(".links")).toBeVisible();
  await expect(page.locator(".nav-menu")).toBeHidden();
  const nav = await page.locator(".nav-in").boundingBox();
  expect(Math.round(nav!.height)).toBe(68);
});
