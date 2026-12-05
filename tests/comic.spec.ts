import { test, expect } from "@playwright/test";
import { chapters } from "../src/content/chapters";
import { cases } from "../src/content/projects";

const parts = ["1 · The problem", "2 · What I did", "3 · Tech stack"];

test("every case file is exactly three panels in reading order", async ({ page }) => {
  await page.goto("/#projects");
  const tabs = page.getByRole("tab");
  const n = await tabs.count();
  expect(n).toBe(cases.length);
  // tabs: number + title only
  await expect(tabs.first()).toHaveAttribute("aria-label", "Case 01, AgentCraft");
  for (const t of await tabs.all()) await expect(t.locator(":scope > span")).toHaveCount(2);
  for (let k = 0; k < n; k++) {
    await tabs.nth(k).click();
    const panel = page.getByRole("tabpanel");
    await expect(panel.locator(".cgrid > .cp")).toHaveCount(3);
    const heads = await panel.getByRole("heading", { level: 4 }).allInnerTexts();
    expect(heads.map((h) => h.replace(/\s+/g, " ").trim().toLowerCase())).toEqual(parts.map((p) => p.toLowerCase()));
    // panel 3 is the tags and nothing else
    const p3 = panel.locator(".pj-p3");
    await expect(p3.locator(":scope > *")).toHaveCount(2);
    await expect(p3.locator(".craft li").first()).toBeVisible();
    // header: case number + title only; status is shown nowhere
    await expect(panel.locator(".pj-title > *")).toHaveCount(2);
    await expect(panel.locator(".pj-title")).not.toContainText(cases[k].status, { ignoreCase: true });
    await expect(tabs.nth(k)).not.toContainText(cases[k].status, { ignoreCase: true });
  }
});

test("Ai PMS keeps its result in panel 2", async ({ page }) => {
  await page.goto("/#case-02");
  await expect(page.getByRole("tab", { name: /Ai PMS/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator(".pj-p2 > .res")).toHaveText("In production, and people use it.");
  await expect(page.locator(".pj-p3")).not.toContainText("In production");
  await expect(page.locator(".pj-title")).toHaveText(/^Case File No. 02s*Ai PMS$/i);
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

const PHOTO_FILTER = "saturate(0.92) contrast(1.04) brightness(1.04)";
/** every filter on the portrait and its ancestors: only the Director's Cut treatment may remain */
const filtersOnPhoto = (el: Element) => {
  const out: string[] = [];
  for (let e: Element | null = el; e && e !== document.documentElement; e = e.parentElement) {
    const f = getComputedStyle(e).filter;
    if (f !== "none") out.push(f);
  }
  return out;
};

test("cover portrait is full colour with the Director's Cut treatment only", async ({ page }) => {
  await page.goto("/");
  const photo = page.locator(".cv-art .pt-photo");
  await expect(photo).toHaveCSS("opacity", "1", { timeout: 5000 });
  expect(await photo.evaluate(filtersOnPhoto)).toEqual([PHOTO_FILTER]);
  await expect(photo).toHaveCSS("object-position", "50% 24%");
  expect(await page.locator(".cv-art .pt").evaluate((e) => getComputedStyle(e).maskImage)).toBe("none");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("cover portrait is static, full colour and visible", async ({ page }) => {
    await page.goto("/");
    const photo = page.locator(".cv-art .pt-photo");
    await expect(photo).toBeVisible();
    expect(await photo.evaluate((e) => [getComputedStyle(e).opacity, getComputedStyle(e).transform])).toEqual(["1", "none"]);
    expect(await photo.evaluate(filtersOnPhoto)).toEqual([PHOTO_FILTER]);
  });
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


test("each section's only h2 is its chapter splash", async ({ page }) => {
  await page.goto("/");
  for (const { id, numeral: no, title } of chapters) {
    const sec = page.locator(`section#${id}`);
    const h2 = sec.getByRole("heading", { level: 2 });
    await expect(h2).toHaveCount(1);
    await expect(h2).toHaveAccessibleName(title);
    expect(await h2.evaluate((e) => !!e.closest(".cp-splash"))).toBe(true);
    await expect(sec).toHaveAccessibleName(title);
    await expect(sec.locator(".ch-no")).toHaveText(`Chapter ${no}`);
  }
});
