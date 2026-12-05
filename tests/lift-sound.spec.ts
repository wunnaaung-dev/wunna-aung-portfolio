import { test, expect, type Page } from "@playwright/test";

type Win = Window & { __audio: (number | string)[]; __ctxCount: number };

/**
 * Fake Web Audio: records what would play. Oscillators log their frequency on start(),
 * noise buffer sources log "noise". Installed before any page script runs.
 */
function stubAudio() {
  const w = window as unknown as Win & Record<string, unknown>;
  w.__audio = [];
  w.__ctxCount = 0;
  const param = (v = 0) => ({
    value: v,
    setValueAtTime(x: number) { this.value = x; return this; },
    linearRampToValueAtTime() { return this; },
    exponentialRampToValueAtTime() { return this; },
  });
  const node = () => ({
    connect(n: unknown) { return n; },
    disconnect() {},
  });
  class FakeCtx {
    state = "suspended";
    currentTime = 0;
    sampleRate = 8000;
    destination = node();
    constructor() { w.__ctxCount++; }
    resume() { this.state = "running"; return Promise.resolve(); }
    suspend() { this.state = "suspended"; return Promise.resolve(); }
    createGain() { return { ...node(), gain: param(1) }; }
    createBiquadFilter() { return { ...node(), type: "", frequency: param(), Q: param() }; }
    createBuffer(_c: number, len: number) { const d = new Float32Array(len); return { getChannelData: () => d }; }
    createBufferSource() {
      return { ...node(), buffer: null, onended: null, start() { w.__audio.push("noise"); }, stop() {} };
    }
    createOscillator() {
      const frequency = param(440);
      return { ...node(), type: "sine", frequency, onended: null, start() { w.__audio.push(Math.round(frequency.value * 10) / 10); }, stop() {} };
    }
  }
  w.AudioContext = FakeCtx;
  w.webkitAudioContext = FakeCtx;
}

async function load(page: Page) {
  await page.addInitScript(stubAudio);
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/");
  await page.waitForTimeout(1200);
}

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

/** Tap by coordinates (Playwright's click would scroll the sticky nav "into view" first). */
async function tapCall(page: Page) {
  const b = (await page.locator(".lift-call").boundingBox())!;
  await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
}

const log = (page: Page) => page.evaluate(() => (window as unknown as Win).__audio);
const clearLog = (page: Page) => page.evaluate(() => void ((window as unknown as Win).__audio = []));

async function ride(page: Page, title: RegExp) {
  await tapCall(page);
  const lift = page.locator("#liftNav");
  await expect(lift).toBeVisible();
  await page.waitForTimeout(800); // doors open
  await clearLog(page);
  await lift.getByRole("link", { name: title }).click();
  await expect(lift).toHaveCount(0, { timeout: 4000 });
}

test("nothing plays on load; ding goes up II → III and down III → I", async ({ page }) => {
  await load(page);
  expect(await page.evaluate(() => (window as unknown as Win).__ctxCount)).toBe(0);

  await scrollToSection(page, "skills");
  await ride(page, /The Case Files/);
  let a = await log(page);
  expect(a[0]).toBe("noise"); // button click first
  expect(a).toContain(1318.5); // E6
  expect(a).not.toContain(1046.5); // no "dong" going up
  expect(a.filter((x) => x === "noise").length).toBeGreaterThanOrEqual(3); // click + tick(s) + rumble

  await ride(page, /git init/);
  a = await log(page);
  expect(a).toContain(1318.5);
  expect(a).toContain(1046.5); // C6: ding–dong going down
});

test("muted (wa-sound = off): nothing plays, the toggle turns it back on", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("wa-sound", "off"));
  await load(page);
  await scrollToSection(page, "skills");
  await ride(page, /The Case Files/);
  expect(await log(page)).toEqual([]);

  await tapCall(page);
  const toggle = page.locator(".lift-sound");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(toggle).toHaveAttribute("aria-label", "Turn sound on");
  await clearLog(page);
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(toggle).toHaveAttribute("aria-label", "Mute sound");
  expect(await page.evaluate(() => localStorage.getItem("wa-sound"))).toBe("on");
  expect(await log(page)).toEqual(["noise"]); // turning on plays a click

  await toggle.click();
  expect(await page.evaluate(() => localStorage.getItem("wa-sound"))).toBe("off");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("still clicks and dings, no ticks or rumble", async ({ page }) => {
    await load(page);
    await scrollToSection(page, "skills");
    await tapCall(page);
    const lift = page.locator("#liftNav");
    await expect(lift).toBeVisible();
    await clearLog(page);
    await lift.getByRole("link", { name: /The Case Files/ }).click();
    await expect(lift).toHaveCount(0);
    const a = await log(page);
    expect(a.filter((x) => x === "noise")).toEqual(["noise"]); // the click only
    expect(a).toContain(1318.5);
  });
});
