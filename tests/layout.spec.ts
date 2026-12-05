import { test, expect } from "@playwright/test";

const widths = [390, 768, 1440];
const headings = ["The Engineer", "Tools of the Trade", "The Case Files", "The Track Record", "The Credentials", "Send Word"];

for (const w of widths) {
  test(`no horizontal scroll at ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto("/");
    await page.waitForTimeout(1500);
    for (const y of [0, 0.25, 0.5, 0.75, 1]) {
      await page.evaluate((f) => window.scrollTo(0, document.documentElement.scrollHeight * f), y);
      await page.waitForTimeout(150);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(over).toBeLessThanOrEqual(0);
    }
  });
}

test("hero text readable by ~1.3s", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Wunna Aung" })).toBeVisible();
  await page.waitForTimeout(1400);
  const op = await page.evaluate(() =>
    [".cover-grid > .cp", ".cta", ".logline", ".billing dd", ".cover-grid .cap"].map((s) => {
      const els = [...document.querySelectorAll(s)];
      return Math.min(...els.map((e) => +getComputedStyle(e).opacity));
    }),
  );
  for (const o of op) expect(o).toBeGreaterThan(0.85);
});

test("no hydration or console errors", async ({ page }) => {
  const errors: string[] = [];
  // the analytics script only exists on Vercel deployments
  page.on("console", (m) => m.type() === "error" && !m.location().url.includes("/_vercel/") && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(800);
  expect(errors).toEqual([]);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("all section headings and tape visible, no pin", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.classList.contains("js"))).toBe(false);
    for (const h of headings) {
      const el = page.getByRole("heading", { level: 2, name: h });
      await el.scrollIntoViewIfNeeded();
      await expect(el).toBeVisible();
      expect(await el.evaluate((e) => +getComputedStyle(e.closest(".sec-head, .ch-head")!).opacity)).toBe(1);
    }
    expect(await page.locator(".pin-spacer").count()).toBe(0);
    expect(await page.locator(".tape").evaluate((e) => +getComputedStyle(e).opacity)).toBe(1);
  });
});

for (const id of ["projects", "contact"]) {
  test(`deep link /#${id} lands on the section`, async ({ page }) => {
    await page.goto(`/#${id}`);
    await page.waitForTimeout(1500);
    const top = await page.evaluate((id) => document.getElementById(id)!.getBoundingClientRect().top, id);
    expect(Math.abs(top)).toBeLessThan(140);
  });
}
