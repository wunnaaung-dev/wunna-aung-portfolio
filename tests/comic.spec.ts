import { test, expect } from "@playwright/test";

const parts = ["1 · The problem", "2 · What I did", "3 · The result"];

test("every case file is exactly three panels in reading order", async ({ page }) => {
  await page.goto("/#projects");
  const tabs = page.getByRole("tab");
  const n = await tabs.count();
  expect(n).toBe(4);
  for (let k = 0; k < n; k++) {
    await tabs.nth(k).click();
    const panel = page.getByRole("tabpanel");
    await expect(panel.locator(".cgrid > .cp")).toHaveCount(3);
    const heads = await panel.getByRole("heading", { level: 4 }).allInnerTexts();
    expect(heads.map((h) => h.replace(/\s+/g, " ").trim().toLowerCase())).toEqual(parts.map((p) => p.toLowerCase()));
    await expect(panel.locator(".pj-p3 .stamp")).toBeVisible();
  }
});

test("Ai PMS result panel carries its result line and status stamp", async ({ page }) => {
  await page.goto("/#case-02");
  await expect(page.getByRole("tab", { name: /Ai PMS/ })).toHaveAttribute("aria-selected", "true");
  const p3 = page.locator(".pj-p3");
  await p3.scrollIntoViewIfNeeded();
  await expect(p3.locator(".stamp")).toHaveText("In production");
  await expect(p3).toContainText("In production, and people use it.");
});

test("cover keeps its plate caption, contents and wire", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".cv-plate")).toHaveText("Plate I · Bangkok, night");
  const contents = page.getByRole("navigation", { name: "Contents" }).getByRole("link");
  await expect(contents).toHaveText(["1About", "2Skills", "3Projects", "4Experience", "5Education", "6Contact"]);
  await expect(page.locator(".tape")).toHaveAttribute("role", "marquee");
});

test("panels wipe in and settle with no clip", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(1300);
  const clips = await page.locator(".cover-grid > .cp").evaluateAll((els) => els.map((e) => getComputedStyle(e).clipPath));
  for (const c of clips) expect(c).toBe("none");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("every panel and caption is static and visible", async ({ page }) => {
    await page.goto("/#projects");
    const st = await page.locator(".cgrid > .cp").evaluateAll((els) =>
      els.map((e) => ({ clip: getComputedStyle(e).clipPath, cap: [...e.querySelectorAll(".cap")].map((c) => +getComputedStyle(c).opacity) })),
    );
    expect(st.length).toBeGreaterThanOrEqual(8);
    for (const s of st) {
      expect(s.clip).toBe("none");
      for (const o of s.cap) expect(o).toBe(1);
    }
  });
});
