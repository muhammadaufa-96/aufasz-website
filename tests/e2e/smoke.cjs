/**
 * Phase 1 end-to-end smoke test (Playwright, no test runner needed).
 *   npm run build && npm run start   # in one terminal
 *   npm run test:e2e                 # in another
 * Env: BASE_URL (default http://localhost:3000), SCREENSHOTS_DIR (default test-results/screenshots)
 */
const { chromium, devices } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const BASE = process.env.BASE_URL || "http://localhost:3000";
const SHOTS = process.env.SCREENSHOTS_DIR || path.join(__dirname, "../../test-results/screenshots");
fs.mkdirSync(SHOTS, { recursive: true });

const PATHS = [
  "/", "/healthcare", "/healthcare/gp", "/healthcare/dental", "/healthcare/aesthetic", "/healthcare/specialist",
  "/healthcare/calculator", "/healthcare/planner", "/healthcare/ckaps", "/healthcare/assistant",
  "/retail", "/fnb", "/office", "/wellness", "/projects", "/estimate", "/contact", "/privacy",
];

let passed = 0;
const failures = [];
async function check(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`  ok   ${name}`);
  } catch (e) {
    failures.push(name);
    console.log(`  FAIL ${name}\n       ${String(e.message || e).split("\n")[0]}`);
  }
}
function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}
const url = (p) => BASE + p;
const nbsp = (s) => s.replace(/ /g, " ");

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const consoleErrors = [];
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(`${page.url()}: ${m.text()}`));
  page.on("pageerror", (e) => consoleErrors.push(`${page.url()}: ${e.message}`));

  console.log("Routes (EN + BM)");
  for (const p of PATHS) {
    for (const lang of ["en", "ms"]) {
      const full = lang === "en" ? p : p === "/" ? "/ms" : `/ms${p}`;
      await check(`${full} renders`, async () => {
        const res = await page.goto(url(full), { waitUntil: "domcontentloaded" });
        assert(res.status() === 200, `status ${res.status()}`);
        assert((await page.locator("h1").count()) === 1, "expected exactly one h1");
        const htmlLang = await page.getAttribute("html", "lang");
        assert(htmlLang === (lang === "en" ? "en-MY" : "ms-MY"), `html lang ${htmlLang}`);
        const canonical = await page.getAttribute('link[rel="canonical"]', "href");
        assert(canonical && new URL(canonical).pathname === full, `canonical ${canonical}`);
        assert((await page.locator('link[rel="alternate"][hreflang="ms-MY"]').count()) === 1, "missing hreflang");
        const noAlt = await page.locator("img:not([alt])").count();
        assert(noAlt === 0, `${noAlt} images without alt`);
      });
    }
  }

  console.log("Routing");
  await check("/en/... redirects to the clean English URL", async () => {
    const res = await page.request.get(url("/en/healthcare"), { maxRedirects: 0 });
    assert(res.status() === 308 && res.headers().location.endsWith("/healthcare"), `got ${res.status()}`);
  });
  await check("e.cabinet page is served at /ecabinet with its assets and corrected facts", async () => {
    const res = await page.goto(url("/ecabinet?lang=ms"), { waitUntil: "networkidle" });
    assert(res.status() === 200, `status ${res.status()}`);
    assert((await page.title()).includes("e.cabinet"), "wrong page title");
    assert(await page.getByRole("link", { name: "e.cabinet by Enoxin" }).first().isVisible(), "e.cabinet header missing");
    const body = await page.textContent("body");
    assert(body.includes("lebih 80 daripadanya klinik") && body.includes("Warranty kabinet sehingga 10 tahun"), "corrected facts missing");
    assert(!body.includes("50 renovasi"), "old clinic count still shown");
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
    await page.waitForLoadState("networkidle");
    const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
    assert(broken.length === 0, `broken images: ${broken.slice(0, 3).join(", ")}`);
    assert((await page.getAttribute("#renoLink", "href")) === "/ms", "full-renovation link should go to the Enoxin BM site");
    await page.goto(url("/ecabinet?lang=en"), { waitUntil: "domcontentloaded" });
    assert((await page.textContent("body")).includes("more than 80 of them clinics"), "English copy not applied");
    assert((await page.getAttribute("#renoLink", "href")) === "/", "full-renovation link should go to the Enoxin EN site");
  });
  await check("main site links to e.cabinet in the visitor's language; old BM URL redirects", async () => {
    await page.goto(url("/"), { waitUntil: "domcontentloaded" });
    assert((await page.locator('header a[href="/ecabinet?lang=en"]').count()) >= 1, "EN header link missing");
    await page.goto(url("/ms"), { waitUntil: "domcontentloaded" });
    assert((await page.locator('header a[href="/ecabinet?lang=ms"]').count()) >= 1, "BM header link missing");
    const res = await page.request.get(url("/ms/ecabinet"), { maxRedirects: 0 });
    assert(res.status() === 308 && res.headers().location.endsWith("/ecabinet?lang=ms"), `got ${res.status()} ${res.headers().location}`);
  });
  await check("unknown page returns 404 with navigation", async () => {
    const res = await page.goto(url("/does-not-exist"));
    assert(res.status() === 404, `status ${res.status()}`);
    assert(await page.getByRole("heading", { name: "That page doesn't exist" }).isVisible(), "branded 404 not shown");
    assert(await page.locator("header").getByRole("link", { name: "Healthcare" }).first().isVisible(), "no site header on 404");
  });
  await check("unknown clinic type returns 404", async () => {
    const res = await page.goto(url("/healthcare/veterinary"));
    assert(res.status() === 404, `status ${res.status()}`);
  });
  await check("sitemap lists EN and BM URLs", async () => {
    const xml = await (await page.request.get(url("/sitemap.xml"))).text();
    assert(xml.includes("/healthcare/planner") && xml.includes("/ms/healthcare/planner"), "missing entries");
  });

  console.log("Desktop navigation");
  await check("Commercial dropdown opens, links to every industry, closes on Escape", async () => {
    await page.goto(url("/"));
    const btn = page.getByRole("button", { name: "Commercial" });
    await btn.click();
    assert((await btn.getAttribute("aria-expanded")) === "true", "not expanded");
    for (const name of ["Retail & boutique", "Café & F&B", "Corporate office", "Gym, wellness & other"]) {
      assert(await page.locator("#commercial-menu").getByRole("link", { name }).isVisible(), `missing ${name}`);
    }
    await page.keyboard.press("Escape");
    assert((await btn.getAttribute("aria-expanded")) === "false", "still expanded");
  });
  await check("homepage healthcare feature leads into the ezclinic hub", async () => {
    await page.goto(url("/"));
    await page.getByRole("link", { name: /Enter ezclinic/ }).click();
    await page.waitForURL("**/healthcare");
    assert(await page.locator('nav[aria-label="ezclinic"]').isVisible(), "ezclinic sub-nav missing");
  });
  await check("ezclinic sub-nav reaches every clinic type and tool", async () => {
    await page.goto(url("/healthcare"));
    const sub = page.locator('nav[aria-label="ezclinic"]');
    for (const [name, p] of [["Dental", "/healthcare/dental"], ["EZ Planner", "/healthcare/planner"], ["EZ Check", "/healthcare/ckaps"]]) {
      await sub.getByRole("link", { name, exact: true }).click();
      await page.waitForURL(`**${p}`);
      assert((await sub.getByRole("link", { name, exact: true }).getAttribute("aria-current")) === "page", `${name} not current`);
    }
  });
  await check("skip link is the first focusable element", async () => {
    await page.goto(url("/"));
    await page.keyboard.press("Tab");
    const text = await page.evaluate(() => document.activeElement && document.activeElement.textContent);
    assert(text === "Skip to content", `first focus: ${text}`);
  });

  console.log("Language switching");
  await check("EN → BM keeps the page and switches language", async () => {
    await page.goto(url("/healthcare/planner"));
    await page.locator('[role="group"][aria-label="Language"]').first().getByRole("link", { name: "BM" }).click();
    await page.waitForURL("**/ms/healthcare/planner");
    assert((await page.getAttribute("html", "lang")) === "ms-MY", "lang not ms-MY");
    assert((await page.locator("h1").textContent()) === "EZ Planner", "wrong page");
  });
  await check("BM → EN returns to the clean URL", async () => {
    await page.locator('[role="group"][aria-label="Bahasa"]').first().getByRole("link", { name: "EN" }).click();
    await page.waitForURL((u) => u.pathname === "/healthcare/planner");
  });

  console.log("Tools");
  // Real rates stay out of this public repo: the checks compare the page with the API instead of hard-coding prices.
  const rangeText = async () => nbsp(await page.getByTestId("estimate-range").textContent());
  const lowOf = (s) => Number(s.split("–")[0].replace(/[^0-9]/g, ""));
  const apiRange = async (body) =>
    page.evaluate(async (b) => {
      const r = await fetch("/api/estimate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) });
      return { status: r.status, data: await r.json() };
    }, body);
  const fmt = (n) => "RM" + n.toLocaleString("en-MY");
  await check("EZ Estimate: range comes from the server rate card and matches the API (GP, 1,000 sqft)", async () => {
    await page.goto(url("/healthcare/calculator?type=gp&area=1000"));
    await page.getByTestId("estimate-range").waitFor();
    const { status, data } = await apiRange({ industry: "gp", areaSqft: 1000, spec: "signature", condition: "light" });
    assert(status === 200 && data.ok, `api ${status}`);
    await page.waitForFunction((t) => document.querySelector('[data-testid="estimate-range"]')?.textContent?.replace(/\u00a0/g, " ") === t, `${fmt(data.min)} – ${fmt(data.max)}`);
    const source = await page.getByTestId("estimate-source").textContent();
    assert(source.includes("Enoxin rate card, including SST") && source.includes(data.rateVersion), `source: ${source}`);
    await page.locator("summary", { hasText: "Where the money goes" }).click();
    assert((await page.getByTestId("estimate-included").textContent()).includes("CKAPS submission management"), "CKAPS not listed as included");
  });
  await check("EZ Estimate: one more toilet raises the range; invalid area shows an error", async () => {
    const before = lowOf(await rangeText());
    await page.getByRole("button", { name: "Toilets to refurbish +1" }).click();
    await page.waitForFunction((b) => Number(document.querySelector('[data-testid="estimate-range"]')?.textContent?.split("–")[0].replace(/[^0-9]/g, "")) > b, before);
    await page.locator('input[type="number"][aria-label="Floor area (sqft)"]').fill("50");
    assert(await page.getByText("Enter a floor area between 200 and 20,000 sqft.").first().isVisible(), "no area error");
    assert((await page.getByTestId("estimate-range").count()) === 0, "range still shown for invalid area");
  });
  await check("EZ Estimate: specialist clinics say they are priced on the GP template; WhatsApp carries the range", async () => {
    await page.goto(url("/healthcare/calculator?type=specialist&area=1200"));
    await page.getByTestId("estimate-note").waitFor();
    assert((await page.getByTestId("estimate-note").textContent()).includes("nearest template"), "no adapted note");
    const range = await rangeText();
    const wa = await page.getByTestId("estimate-whatsapp").getAttribute("href");
    assert(wa.startsWith("https://wa.me/601158547313?text=") && nbsp(decodeURIComponent(wa)).includes(range), `whatsapp href ${wa}`);
  });
  await check("Commercial estimate: office 1,500 sqft gets a range from the same rate card", async () => {
    await page.goto(url("/estimate?industry=office&area=1500"));
    await page.getByTestId("estimate-range").waitFor();
    const { data } = await apiRange({ industry: "office", areaSqft: 1500, spec: "signature", condition: "light" });
    await page.waitForFunction((t) => document.querySelector('[data-testid="estimate-range"]')?.textContent?.replace(/\u00a0/g, " ") === t, `${fmt(data.min)} – ${fmt(data.max)}`);
  });
  await check("Estimate API validates input and the rate card never reaches the browser", async () => {
    // From Node, not the page, so the deliberate 422 does not count as a browser console error.
    const res = await fetch(url("/api/estimate"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ industry: "gp", areaSqft: 50, spec: "x", condition: "light", adjustments: { xray_rooms: 1 } }) });
    const bad = { status: res.status, data: await res.json() };
    assert(bad.status === 422 && bad.data.errors.includes("area") && bad.data.errors.includes("spec"), `got ${bad.status}`);
    assert(!JSON.stringify((await apiRange({ industry: "gp", areaSqft: 1000, spec: "signature", condition: "light" })).data).includes("unitRate"), "unit rates in response");
    const scripts = await page.evaluate(() => [...document.scripts].map((s) => s.src).filter(Boolean));
    for (const src of scripts) {
      const js = await (await fetch(src)).text();
      for (const needle of ["Gypsum board partition", "asasFactor", "ckaps_management"]) assert(!js.includes(needle), `${needle} found in ${src}`);
    }
  });
  await check("Homepage clinic band shows a live range from the API", async () => {
    await page.goto(url("/"));
    await page.waitForFunction(() => /RM\d/.test(document.querySelector('[data-testid="mini-range"]')?.textContent ?? ""));
  });
  await check("EZ Planner: 1,400 sqft GP sketch flags items for professional review", async () => {
    await page.goto(url("/healthcare/planner?type=gp"));
    const flags = await page.getByTestId("planner-flags").textContent();
    for (const f of ["Accessibility", "Actual dimensions", "Toilet location", "Power load"]) assert(flags.includes(f), `missing flag ${f}`);
    assert(await page.getByText("not a construction drawing", { exact: false }).isVisible(), "no disclaimer");
  });
  await check("EZ Check: all Yes → 100% and ready; never a pass/fail", async () => {
    await page.goto(url("/healthcare/ckaps"));
    const yes = page.locator("label", { hasText: /^Yes$/ });
    for (let i = 0; i < (await yes.count()); i++) await yes.nth(i).click();
    assert((await page.getByTestId("readiness-score").textContent()) === "100%", "score not 100%");
    assert(await page.getByRole("heading", { name: "Ready for a consultation" }).isVisible(), "level not ready");
    assert(await page.getByText("It is not a regulatory assessment", { exact: false }).isVisible(), "no disclaimer");
  });
  await check("EZ Assistant: scripted intake ends with tool suggestions and a human hand-off", async () => {
    await page.goto(url("/healthcare/assistant"));
    for (const choice of ["Dental", "No, there's an old fit-out", "Not yet", "1,000 to 1,500 sqft"]) {
      await page.getByRole("button", { name: choice, exact: true }).click();
    }
    assert(await page.getByRole("link", { name: "See a cost range in EZ Estimate" }).isVisible(), "no estimate suggestion");
    assert(await page.getByText("I won't guess", { exact: false }).isVisible(), "no escalation line");
  });
  await check("Estimate → contact carries the brief over", async () => {
    await page.goto(url("/healthcare/calculator?type=gp&area=1000"));
    await page.getByTestId("estimate-range").waitFor();
    await page.getByRole("link", { name: "Send as project brief" }).click();
    await page.waitForURL("**/contact?**");
    await page.getByText("Brought over from the tool you used:").waitFor({ timeout: 5000 });
    assert((await page.locator("select").first().inputValue()) === "gp", "industry not prefilled");
  });
  await check("Contact form: empty submit shows errors; valid submit prepares the brief (nothing sent)", async () => {
    await page.goto(url("/contact"));
    await page.getByRole("button", { name: "Prepare my brief" }).click();
    assert(await page.getByText("Some fields need attention.").isVisible(), "no error summary");
    assert((await page.getByLabel("Your name").getAttribute("aria-invalid")) === "true", "name not invalid");
    await page.getByLabel("Your name").fill("Test Doctor");
    await page.getByLabel("Mobile number").fill("12345");
    await page.getByLabel("Type of space").selectOption("dental");
    await page.getByLabel(/I agree/).check();
    await page.getByRole("button", { name: "Prepare my brief" }).click();
    assert(await page.getByText("Enter a Malaysian mobile number", { exact: false }).first().isVisible(), "phone error missing");
    await page.getByLabel("Mobile number").fill("012-345 6789");
    await page.getByRole("button", { name: "Prepare my brief" }).click();
    const brief = await page.getByTestId("brief").textContent();
    assert(brief.includes("Test Doctor") && brief.includes("Dental clinic"), "brief incomplete");
    const waBrief = await page.getByRole("link", { name: "Send on WhatsApp" }).getAttribute("href");
    assert(waBrief.startsWith("https://wa.me/601158547313?text=") && decodeURIComponent(waBrief).includes("Test Doctor"), `brief WhatsApp href ${waBrief}`);
    const footerWa = page.locator("footer").getByRole("link", { name: "011-5854 7313" });
    assert((await footerWa.getAttribute("href")) === "https://wa.me/601158547313", "footer WhatsApp link wrong");
  });

  await check("footer shows phone, email, office, CIDB, SSM and project count", async () => {
    await page.goto(url("/"), { waitUntil: "networkidle" });
    const footer = page.locator("footer");
    assert((await footer.getByRole("link", { name: "03-8657 7987" }).getAttribute("href")) === "tel:+60386577987", "phone link wrong");
    assert((await footer.getByRole("link", { name: "info@enoxin.my" }).getAttribute("href")) === "mailto:info@enoxin.my", "email link wrong");
    const text = await footer.textContent();
    assert(text.includes("Bandar Puncak Alam") && text.includes("grade G3"), "office or CIDB missing");
    assert(text.includes("202501038295") && !text.includes("Pending"), "SSM number missing or still pending");
    assert(text.includes("more than 100 projects"), "project count missing");
  });

  await check("projects page: 22 real projects, healthcare first, photos load, thumbnails swap", async () => {
    await page.goto(url("/projects"), { waitUntil: "networkidle" });
    const ids = await page.locator("main section[id]").evaluateAll((s) => s.map((x) => x.id));
    assert(ids.join() === "healthcare,commercial,residential", `sections ${ids}`);
    assert((await page.locator("main article").count()) === 22, "expected 22 projects");
    // Lazy images only load near the viewport, so walk down the page first.
    for (const img of await page.locator("main article img").all()) await img.scrollIntoViewIfNeeded();
    await page.waitForLoadState("networkidle");
    const broken = await page.locator("main article img").evaluateAll((imgs) => imgs.filter((i) => !i.complete || i.naturalWidth === 0).length);
    assert(broken === 0, `${broken} images failed to load`);
    const first = page.locator("main article").first();
    const before = await first.locator("img").first().getAttribute("alt");
    await first.getByRole("button", { name: "Show photo 2 of 7" }).click();
    const after = await first.locator("img").first().getAttribute("alt");
    assert(before !== after, "thumbnail did not swap the main photo");
    assert((await first.getByRole("button", { name: "Show photo 2 of 7" }).getAttribute("aria-pressed")) === "true", "aria-pressed not set");
  });

  await check("homepage and ezclinic hub show real project photos, healthcare-led", async () => {
    await page.goto(url("/"), { waitUntil: "networkidle" });
    const hero = page.locator("main section").first();
    assert((await hero.locator("video").count()) === 0, "hero should not use a video");
    assert((await hero.locator(".hero-lines path").count()) > 50, "hero line drawing missing");
    assert((await hero.textContent()).includes("Luma Clinic, Petaling Jaya"), "hero caption should name the real project");
    assert(!(await hero.textContent()).includes("AI"), "hero must not show AI material");
    await page.waitForFunction(() => { const i = document.querySelector("main .hero-photo"); return i && i.complete && i.naturalWidth > 0 && !/[1-9]/.test(getComputedStyle(i).clipPath); }, null, { timeout: 8000 });
    const tiles = page.locator("section:has(#proof-title) li");
    assert((await tiles.count()) === 5, "expected 5 project tiles");
    assert((await tiles.first().textContent()).includes("Luma Clinic"), "first tile should be Luma Clinic");
    await page.goto(url("/ms/healthcare"), { waitUntil: "networkidle" });
    assert((await page.locator("section:has(#built-title) img").count()) === 4, "expected 4 clinic photos on the hub");
  });

  // Desktop screenshots
  for (const [name, p] of [["desktop-home", "/"], ["desktop-healthcare", "/healthcare"], ["desktop-ez-estimate", "/healthcare/calculator"], ["desktop-ez-planner", "/healthcare/planner"], ["desktop-office", "/office"]]) {
    await page.goto(url(p), { waitUntil: "networkidle" });
    await page.waitForTimeout(4200); // let the hero reveal finish
    await page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true });
  }

  console.log("Mobile (iPhone 13)");
  const mctx = await browser.newContext({ ...devices["iPhone 13"] });
  const m = await mctx.newPage();
  m.on("pageerror", (e) => consoleErrors.push(`${m.url()}: ${e.message}`));
  await check("no horizontal overflow on any page", async () => {
    for (const p of PATHS) {
      await m.goto(url(p), { waitUntil: "domcontentloaded" });
      const over = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert(over <= 0, `${p} overflows by ${over}px`);
    }
  });
  await check("mobile menu opens, locks scroll, closes on Escape, navigates", async () => {
    await m.goto(url("/"));
    const btn = m.getByRole("button", { name: "Menu" });
    await btn.click();
    const box = await m.locator("#mobile-menu").boundingBox();
    assert(box && box.height >= 600, `menu panel height ${box && box.height}`);
    assert(await m.locator("#mobile-menu").getByRole("link", { name: "Corporate office" }).isVisible(), "menu links not visible");
    assert((await m.evaluate(() => document.body.style.overflow)) === "hidden", "scroll not locked");
    await m.screenshot({ path: path.join(SHOTS, "mobile-menu-open.png") });
    await m.keyboard.press("Escape");
    assert(await m.locator("#mobile-menu").isHidden(), "menu not closed by Escape");
    await btn.click();
    await m.locator("#mobile-menu").getByRole("button", { name: "Close menu" }).click();
    assert(await m.locator("#mobile-menu").isHidden(), "menu not closed by its close button");
    await m.getByRole("button", { name: "Menu" }).click();
    await m.locator("#mobile-menu").getByRole("link", { name: "Corporate office" }).click();
    await m.waitForURL("**/office");
    assert(await m.locator("#mobile-menu").isHidden(), "menu stays open after navigation");
  });
  for (const [name, p] of [["mobile-home", "/"], ["mobile-healthcare-bm", "/ms/healthcare"], ["mobile-ez-estimate", "/healthcare/calculator"]]) {
    await m.goto(url(p), { waitUntil: "networkidle" });
    await m.waitForTimeout(2600);
    await m.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true });
  }

  console.log("Reduced motion");
  await check("hero shows the finished photo at once with prefers-reduced-motion", async () => {
    const rctx = await browser.newContext({ reducedMotion: "reduce" });
    const r = await rctx.newPage();
    await r.goto(url("/"), { waitUntil: "networkidle" });
    const photo = r.locator("main .hero-photo");
    assert((await photo.evaluate((i) => i.complete && i.naturalWidth > 0)), "hero photo did not load");
    assert((await photo.evaluate((i) => getComputedStyle(i).clipPath)) === "none", "photo should not be clipped with reduced motion");
    assert(await r.locator("main .hero-lines").isHidden(), "line drawing should be hidden with reduced motion");
    await rctx.close();
  });

  await check("no console or page errors anywhere", async () => {
    const real = consoleErrors.filter((e) => !/status of 404/.test(e)); // expected on the 404 checks
    assert(real.length === 0, real.slice(0, 3).join(" | "));
  });

  await browser.close();
  console.log(`\n${passed} passed, ${failures.length} failed`);
  if (failures.length) process.exit(1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
