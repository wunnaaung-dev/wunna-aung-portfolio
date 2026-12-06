import { test, expect } from "@playwright/test";

test("case-file tabs work with the keyboard", async ({ page }) => {
  await page.goto("/#projects");
  const first = page.getByRole("tab", { name: /Sati/ });
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /AgentCraft/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tab", { name: /AgentCraft/ })).toBeFocused();
  await expect(page.getByRole("heading", { level: 3, name: "AgentCraft" })).toBeVisible();
});

test("deep link opens the right case", async ({ page }) => {
  await page.goto("/#case-04");
  await expect(page.getByRole("tab", { name: /Competition Platform/ })).toHaveAttribute("aria-selected", "true");
  await page.goto("/#case-06");
  await expect(page.getByRole("tab", { name: /Laco Invoice/ })).toHaveAttribute("aria-selected", "true");
});

test("Sati opens its live site in a new tab", async ({ page }) => {
  await page.goto("/#case-01");
  const live = page.getByRole("link", { name: /Visit the live site of Sati/ });
  await expect(live).toHaveAttribute("href", "https://ai-expense-tracker-frontend-pied.vercel.app");
  await expect(live).toHaveAttribute("target", "_blank");
  await expect(live).toHaveAttribute("rel", /noopener/);
});

test("lightbox opens, traps focus, closes on Escape and returns focus", async ({ page }) => {
  await page.goto("/#projects");
  const open = page.getByRole("button", { name: "Enlarge plate" });
  await open.scrollIntoViewIfNeeded();
  await open.click();
  const dlg = page.getByRole("dialog", { name: "Evidence viewer" });
  await expect(dlg).toBeVisible();
  await expect(page.getByRole("button", { name: "Close viewer" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(dlg).toContainText("Plate A2");
  await page.keyboard.press("Escape");
  await expect(dlg).toHaveCount(0);
  await expect(open).toBeFocused();
});
