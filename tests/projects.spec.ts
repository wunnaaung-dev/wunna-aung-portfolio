import { test, expect } from "@playwright/test";

test("case-file tabs work with the keyboard", async ({ page }) => {
  await page.goto("/#projects");
  const first = page.getByRole("tab", { name: /AgentCraft/ });
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /Ai PMS/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tab", { name: /Ai PMS/ })).toBeFocused();
  await expect(page.getByRole("heading", { level: 3, name: "Ai PMS" })).toBeVisible();
});

test("deep link opens the right case", async ({ page }) => {
  await page.goto("/#case-03");
  await expect(page.getByRole("tab", { name: /Competition Platform/ })).toHaveAttribute("aria-selected", "true");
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
