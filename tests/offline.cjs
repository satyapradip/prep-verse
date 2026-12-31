// Run with NODE_PATH pointing at the existing Playwright CLI node_modules.
const { chromium } = require("playwright");
const { mkdtempSync, readFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { createServer } = require("node:http");
const assert = require("node:assert/strict");
const pack = JSON.parse(readFileSync("out/starter.json"));
const phase3 = process.argv.includes("--phase3");
const phase14 = process.argv.includes("--phase14");
const phase13 = process.argv.includes("--phase13");
const phase12 = process.argv.includes("--phase12");
const phase11 = process.argv.includes("--phase11");
const phase10 = process.argv.includes("--phase10");
const subjectUpgrade = phase14 || phase13 || phase12 || phase10 || phase11;
const phase9 = process.argv.includes("--phase9");
const phase8 = process.argv.includes("--phase8");
const phase7 = process.argv.includes("--phase7");
const phase6 = process.argv.includes("--phase6");
const phase5 = process.argv.includes("--phase5");
const phase4 = process.argv.includes("--phase4");
const pinnedUpgrade =
  subjectUpgrade || phase9 || phase8 || phase7 || phase4 || phase5 || phase6;
const upgrade = pinnedUpgrade || phase3 || process.argv.includes("--upgrade");
let dir = phase14
  ? "output/phase14-baseline"
  : phase13
    ? "output/phase13-baseline"
    : phase12
      ? "output/phase12-baseline"
      : phase11
        ? "output/phase11-baseline"
        : phase10
          ? "output/phase10-baseline"
          : phase9
            ? "output/phase9-baseline"
            : phase8
              ? "output/phase8-baseline"
              : phase7
                ? "output/phase7-baseline"
                : phase6
                  ? "output/phase6-baseline"
                  : phase5
                    ? "output/phase5-baseline"
                    : phase4
                      ? "output/phase4-baseline"
                      : phase3
                        ? "output/phase3-baseline"
                        : upgrade
                          ? "output/phase2-baseline"
                          : "out";
const baseline = JSON.parse(readFileSync(dir + "/starter.json"));
const files = new Set([
  ...(baseline.subjects ?? []).flatMap((s) => s.files.map((f) => f.url)),
  ...baseline.files.map((f) => f.url.split("?")[0]),
  ...pack.subjects.flatMap((s) => s.files.map((f) => f.url)),
  ...pack.files.map((f) => f.url.split("?")[0]),
  "/starter.json",
  "/prepverse-worker.js",
]);
const profile = mkdtempSync(join(tmpdir(), "prepverse-offline-"));
let corrupt = false;
const server = createServer((req, res) => {
  const path = req.url.split("?")[0];
  if (!files.has(path)) {
    res.writeHead(404);
    res.end();
    return;
  }
  const file = path.endsWith("/") ? path + "index.html" : path;
  const mime = {
    bin: "application/octet-stream",
    txt: "text/plain",
    js: "text/javascript",
    html: "text/html",
    woff2: "font/woff2",
    json: "application/json",
    svg: "image/svg+xml",
    css: "text/css",
  }[file.split(".").pop()];
  res.setHeader("Content-Type", mime);
  res.setHeader("Cache-Control", "no-store");
  res.end(
    corrupt &&
      path ===
        (phase14
          ? "/java/pipeline-v1.bin"
          : phase13
            ? "/networks/routes-v1.bin"
            : phase12
              ? "/os/scheduling-v1.bin"
              : phase11
                ? "/dbms/queries-v1.bin"
                : phase10
                  ? "/oop/solid-v1.bin"
                  : "/challenge/placement-01/")
      ? "bad update"
      : readFileSync(dir + file),
  );
});
let context;
const errors = [];
async function start(offline = false) {
  context = await chromium.launchPersistentContext(profile, {
    channel: "chrome",
    headless: true,
    offline,
    viewport: { width: 1220, height: 900 },
  });
  const page = context.pages()[0] || (await context.newPage());
  page.setDefaultTimeout(15000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  return page;
}
const button = (p, name) => p.getByRole("button", { name, exact: true });
const click = (p, name) => button(p, name).click();
async function run() {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const root = "http://127.0.0.1:" + server.address().port + "/";
  let p = await start();
  await p.goto(root);
  if (upgrade) {
    await click(p, "Practice");
    await p
      .locator(".task")
      .filter({ hasText: "Deadlock conditions" })
      .first()
      .click();
    await p.locator(".choice").nth(3).click();
    await click(p, "Check answer");
    await p.locator(".answerNote").waitFor();
    await click(p, "Exit set");
    await click(p, "Today");
  }
  await click(p, "Offline & backup");
  await click(p, "Download pack");
  await p.getByText("Ready offline").waitFor();
  const active = (page) =>
    page.evaluate(
      async () =>
        (
          await (
            await caches.match("/starter.json", {
              cacheName: "prepverse-index",
            })
          ).json()
        ).cache,
    );
  const a = await active(p);
  if (phase14) {
    await click(p, "Download Java");
    await button(p, "Remove Java").waitFor();
  }
  if (phase13 || phase14) {
    await click(p, "Download Networks");
    await button(p, "Remove Networks").waitFor();
  }
  const readProfile = (page) =>
    page.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const req = indexedDB.open("prepverse-study");
          req.onsuccess = () => {
            const db = req.result;
            const get = db
              .transaction("profiles")
              .objectStore("profiles")
              .get("guest");
            get.onsuccess = () => {
              db.close();
              resolve(JSON.parse(get.result));
            };
            get.onerror = () => reject(get.error);
          };
        }),
    );
  const readMock = async (page) => (await readProfile(page)).mock;
  let pinned;
  const startMock = async (page) => {
    if (subjectUpgrade) {
      await click(page, "Practice");
      await click(page, "Subject sets");
      if (phase11) await click(page, "DBMS");
      if (phase14) await click(page, "Java");
      if (phase13) await click(page, "Networks (CN)");
      if (phase12) await click(page, "OS");
      await page.locator(".bookLevels button").nth(2).click();
      await page.getByLabel("Assessment timer").selectOption("timed");
      await click(page, "Start Advanced assessment →");
    } else if (phase8 || phase9) {
      await click(page, "Companies");
      await page.locator(".pathCard").filter({ hasText: "Amazon" }).click();
      await page
        .getByLabel(
          phase9
            ? "Amazon · Event streams timer"
            : "Amazon · Sequence practice timer",
        )
        .selectOption("timed");
      await click(
        page,
        phase9
          ? "Start Amazon · Event streams"
          : "Start Amazon · Sequence practice",
      );
    } else if (phase7) {
      await click(page, "Sprints");
      await page.getByLabel("Diagnostic timer").selectOption("timed");
      await click(page, "Start diagnostic");
    } else if (phase6) {
      await click(page, "Companies");
      await page
        .locator(".pathCard")
        .filter({ hasText: "TCS All India" })
        .click();
      await page
        .getByLabel("TCS · Foundation skills timer")
        .selectOption("timed");
      await click(page, "Start TCS · Foundation skills");
    } else {
      await click(page, "Sprints");
      await click(page, "Build a mock");
      await page.getByLabel("Round timer").selectOption("timed");
      await click(page, "Start mock");
    }
    await click(page, "Flag");
    await button(page, "Flagged").waitFor();
    await page
      .getByRole("radio")
      .nth(phase8 ? 1 : 0)
      .click();
    await page.locator(".exam[aria-busy=false] input:checked").waitFor();
    await click(page, "Next");
    await page
      .getByText(
        subjectUpgrade
          ? "Question 2 of 40"
          : phase9 || phase8
            ? "Question 2 of 4"
            : phase7
              ? "Question 2 of 6"
              : phase6
                ? "Question 2 of 3"
                : "Question 2 of 5",
        {
          exact: true,
        },
      )
      .waitFor();
  };
  if (upgrade) {
    assert.equal(
      baseline.catalog,
      phase14
        ? 14
        : phase13
          ? 13
          : phase12
            ? 12
            : phase11
              ? 11
              : phase10
                ? 10
                : phase9
                  ? 9
                  : phase8
                    ? 8
                    : phase7
                      ? 7
                      : phase6
                        ? 6
                        : phase5
                          ? 5
                          : phase4
                            ? 4
                            : phase3
                              ? 3
                              : undefined,
    );
    const download = p.waitForEvent("download");
    await click(p, "Export JSON");
    const backup = await (await download).path();
    const { parseBackup } = await import("../lib/backup.ts");
    const prior = parseBackup(readFileSync(backup, "utf8"));
    assert.equal(prior.attempts[0].itemId, "os.order");
    assert.equal(prior.attempts[0].revision, phase3 || pinnedUpgrade ? 2 : 1);
    await click(p, "Close device settings");
    if (pinnedUpgrade) {
      await startMock(p);
      if (subjectUpgrade) {
        await click(p, "Skip");
        await p.getByText("Question 3 of 40", { exact: true }).waitFor();
      }
      await click(p, "Resume later");
      await button(p, "Resume mock").waitFor();
      pinned = await readMock(p);
      if (subjectUpgrade) {
        assert.equal(
          pinned.form,
          phase14
            ? "java-v1-a-all"
            : phase13
              ? "networks-v1-a-all"
              : phase12
                ? "os-v1-a-all"
                : phase11
                  ? "dbms-v1-a-all"
                  : "oop-v1-a-all",
        );
        assert.equal(pinned.plan.length, 40);
        assert.equal(pinned.plan[0].choice, 0);
        assert.ok(pinned.plan[0].flagged && pinned.plan[1].skipped);
        assert.equal(pinned.index, 2);
        assert.equal(pinned.deadline - pinned.started, 3600000);
      }
      if (phase8 || phase9) {
        assert.equal(pinned.recipe, phase9 ? "events" : "sequences");
        assert.equal(pinned.deadline - pinned.started, 540000);
        assert.equal(pinned.plan.length, 4);
        assert.equal(pinned.plan[0].choice, phase9 ? 0 : 1);
        assert.ok(pinned.plan[0].flagged);
      }
      if (phase7) {
        assert.equal(pinned.preset, "diagnostic");
        assert.equal(pinned.deadline - pinned.started, 540000);
        assert.equal(pinned.plan.length, 6);
      }
      if (phase6) {
        assert.equal(pinned.recipe, "foundation");
        assert.equal(pinned.deadline - pinned.started, 300000);
      }
    } else {
      await p.getByLabel("Time per question").selectOption("60");
      await click(p, "Start practice");
      await click(p, "I’m stuck");
      await p.locator(".choice").nth(1).click();
      await p.locator(".choice[aria-pressed=true]").waitFor();
      await click(p, "Resume later");
      await button(p, "Resume set").waitFor();
    }
    dir = "out";
    await p.reload();
    await button(p, pinnedUpgrade ? "Resume mock" : "Resume set").waitFor();
    await click(p, "Offline & backup");
    if (pinnedUpgrade)
      assert.equal(await button(p, "Import JSON").isDisabled(), true);
    await p.getByText("Earlier pack", { exact: false }).waitFor();
    if (subjectUpgrade) assert.ok(await button(p, "Remove pack").isDisabled());
    await p.getByText("Update available", { exact: false }).waitFor();
  } else await p.screenshot({ path: "DOCS/Offline-ready.png" });
  corrupt = true;
  await click(p, "Update pack");
  await p.getByText("Download failed.", { exact: false }).waitFor();
  assert.equal(await active(p), a);
  if (upgrade) {
    // Exercise the intact old application offline before retrying the update.
    await context.setOffline(true);
    await p.reload();
    if (pinnedUpgrade) {
      await button(p, "Resume mock").waitFor();
      assert.deepEqual(await readMock(p), pinned);
      assert.equal(
        await button(p, "Offline & backup").count(),
        phase5 || phase6 || phase7 || phase8 || phase9 || subjectUpgrade
          ? 1
          : 0,
      );
    } else {
      await button(p, "Resume set").waitFor();
      await click(p, "Offline & backup");
      await p
        .getByText(phase3 ? "Keep all 12 skills" : "Keep all five skills", {
          exact: false,
        })
        .waitFor();
    }
    await context.setOffline(false);
    await p.reload();
    await click(p, "Offline & backup");
    await p.getByText("Update available", { exact: false }).waitFor();
  }
  corrupt = false;
  await click(p, upgrade ? "Update pack" : "Retry download");
  await p
    .locator("button:enabled")
    .filter({ hasText: "Update pack" })
    .waitFor();
  assert.notEqual(await active(p), a);
  const manifest = () =>
    p.evaluate(
      async () =>
        await (
          await caches.match("/starter.json", { cacheName: "prepverse-index" })
        ).json(),
    );
  const restored = (await manifest()).active;
  assert.deepEqual(
    Object.keys(restored).sort(),
    phase14
      ? ["Java", "Networks"]
      : phase13
        ? ["Networks"]
        : phase12
          ? ["DBMS", "OOP", "OS"]
          : phase11
            ? ["DBMS", "OOP"]
            : phase10
              ? ["OOP"]
              : [],
  );
  if (phase14) assert.ok(await button(p, "Remove Java").isDisabled());
  if (phase13) assert.ok(await button(p, "Remove Networks").isDisabled());
  if (phase12) assert.ok(await button(p, "Remove OS").isDisabled());
  if (!upgrade) {
    const before = await manifest();
    // Without a subject, an offline start must fail before exposure or clock creation.
    await click(p, "Close device settings");
    await context.setOffline(true);
    await p.goto(root + "?preview#python");
    const clean = await readProfile(p);
    await click(p, "Start Beginner assessment →");
    await p
      .getByText(/Could not verify Python/)
      .first()
      .waitFor();
    assert.deepEqual(await readProfile(p), clean);
    await context.setOffline(false);
    await p.goto(root);
    await click(p, "Offline & backup");
    await button(p, "Download Python").waitFor();
    await p.route(
      "**/python/modules-v1.bin",
      (route) => route.fulfill({ status: 200, body: "damaged" }),
      { times: 1 },
    );
    await click(p, "Download Python");
    await p.getByText(/Download failed/).waitFor();
    assert.deepEqual(await manifest(), before);
    await p.evaluate(() => {
      const put = Cache.prototype.put;
      Cache.prototype.put = function (...args) {
        if (String(args[0]).includes("python/")) {
          Cache.prototype.put = put;
          throw new DOMException("Quota", "QuotaExceededError");
        }
        return put.apply(this, args);
      };
    });
    await click(p, "Download Python");
    await p.waitForFunction(() =>
      Array.from(document.querySelectorAll("button")).some(
        (b) => b.textContent === "Download Python" && !b.disabled,
      ),
    );
    assert.deepEqual(await manifest(), before);
    await p.getByText(/Download failed/).waitFor();
    await click(p, "Download Python");
    await button(p, "Remove Python").waitFor();
    const good = await manifest();
    // Tear down a separate tab after several new assets have been staged.
    const interrupted = await context.newPage();
    await interrupted.goto(root);
    await click(interrupted, "Offline & backup");
    await button(interrupted, "Update Python").waitFor();
    await interrupted.route("**/python/modules-v1.bin", () => {});
    const partial = interrupted.waitForRequest("**/python/modules-v1.bin");
    await click(interrupted, "Update Python");
    await partial;
    await interrupted.close();
    assert.deepEqual(await manifest(), good);
    await p.route(
      "**/python/syntax-v1.bin",
      (route) => route.fulfill({ status: 200, body: "bad update" }),
      { times: 1 },
    );
    await click(p, "Update Python");
    await p.getByText(/Download failed/).waitFor();
    assert.deepEqual(await manifest(), good);
    await click(p, "Remove Python");
    await button(p, "Download Python").waitFor();
    assert.equal((await manifest()).active.Python, undefined);
    const other = await context.newPage();
    await other.goto(root);
    await click(other, "Offline & backup");
    await button(other, "Download Python").waitFor();
    await Promise.all([
      click(p, "Download OOP"),
      click(other, "Download Python"),
    ]);
    await button(p, "Remove Python").waitFor();
    await button(p, "Remove OOP").waitFor();
    await other.close();
    // A settings panel with no cross-tab notifications must not delete
    // the replacement installed by a newer panel.
    const stale = await context.newPage();
    await stale.addInitScript(() => {
      Object.defineProperty(window, "BroadcastChannel", { value: undefined });
    });
    await stale.goto(root);
    await click(stale, "Offline & backup");
    await button(stale, "Remove Python").waitFor();
    const previous = await manifest();
    await click(p, "Update Python");
    await p
      .locator("button:enabled")
      .filter({ hasText: "Update Python" })
      .waitFor();
    const updated = await manifest();
    assert.notEqual(updated.active.Python, previous.active.Python);
    await click(stale, "Remove Python");
    await stale.getByText(/Removal blocked/).waitFor();
    assert.deepEqual(await manifest(), updated);
    await stale.close();
    await p.setViewportSize({ width: 320, height: 760 });
    assert.ok(
      await p
        .locator(".deviceModal")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    );
    await p.setViewportSize({ width: 390, height: 1070 });
    await p
      .locator(".subjectDownloads")
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await p.screenshot({ path: "DOCS/Python-packs-phone.png" });
    await p.setViewportSize({ width: 1220, height: 900 });
  }
  if (!phase13 && !phase14)
    for (const { name } of pack.subjects) {
      if (!(await manifest()).active[name]) await click(p, "Download " + name);
      await button(p, "Remove " + name).waitFor();
    }
  assert.equal(
    await p.evaluate(
      async () =>
        (await caches.keys()).filter((k) => k.startsWith("prepverse-pack-"))
          .length,
    ),
    phase14 ? 3 : phase13 ? 2 : 7,
  );
  if (!upgrade) {
    await p
      .locator(".subjectDownloads")
      .screenshot({ path: "DOCS/Python-packs.png" });
  }
  await click(p, "Close device settings");
  if (!upgrade) {
    await p.getByLabel("Time per question").selectOption("60");
    await click(p, "Start practice");
    await click(p, "I’m stuck");
    await p.locator(".choice").nth(1).click();
    await p.locator(".choice[aria-pressed=true]").waitFor();
  }
  await context.close();
  await new Promise((r) => server.close(r));
  p = await start(true);
  const seen = new Set();
  const watchResponses = (page) =>
    page.on("response", (r) => {
      if (r.fromServiceWorker()) seen.add(r.url());
    });
  watchResponses(p);
  await p.goto(root);
  if (phase13 || phase14) assert.deepEqual((await manifest()).active, restored);
  if (pinnedUpgrade) {
    assert.deepEqual(await readMock(p), pinned);
    await button(p, "Resume mock").waitFor();
  } else {
    await click(p, "Resume set");
    await p.locator(".choice[aria-pressed=true]").waitFor();
    await p.getByText("Hint used").waitFor();
    await click(p, "Check answer");
    await p.getByText("With a hint", { exact: false }).first().waitFor();
    await click(p, "Exit set");
    await startMock(p);
  }
  await context.close();
  p = await start(true);
  watchResponses(p);
  await p.goto(root);
  if (phase13 || phase14) assert.deepEqual((await manifest()).active, restored);
  if (pinnedUpgrade) assert.deepEqual(await readMock(p), pinned);
  await click(p, "Resume mock");
  await p
    .getByText(
      subjectUpgrade
        ? "Question 3 of 40"
        : phase9 || phase8
          ? "Question 2 of 4"
          : phase7
            ? "Question 2 of 6"
            : phase6
              ? "Question 2 of 3"
              : "Question 2 of 5",
      { exact: true },
    )
    .waitFor();
  await p
    .getByText(
      subjectUpgrade
        ? "1 answered · 39 unanswered"
        : phase9 || phase8
          ? "1 answered · 3 unanswered"
          : phase7
            ? "1 answered · 5 unanswered"
            : phase6
              ? "1 answered · 2 unanswered"
              : "1 answered · 4 unanswered",
    )
    .waitFor();
  if (subjectUpgrade) await click(p, "Previous");
  await click(p, "Previous");
  await button(p, "Flagged").waitFor();
  await p.locator("input:checked").waitFor();
  await click(p, "Submit mock");
  await click(p, "Confirm submission");
  await p.locator(".reportBanner").waitFor();
  if (subjectUpgrade || phase8 || phase9) {
    const snapshot = await readProfile(p);
    assert.equal(snapshot.state.attempts.length, 2);
    assert.equal(snapshot.state.pending.length, 1);
    assert.ok(snapshot.mock.submitted);
    await p.reload();
    await click(p, "View last mock report");
    await p.locator(".reportBanner").waitFor();
    assert.deepEqual(await readProfile(p), snapshot);
  }
  if (subjectUpgrade)
    await click(
      p,
      phase14
        ? "Back to Java"
        : phase13
          ? "Back to Networks"
          : phase12
            ? "Back to OS"
            : phase11
              ? "Back to DBMS"
              : "Back to OOP",
    );
  else if (phase6 || phase8 || phase9) {
    await click(p, "Back to Companies");
    await click(p, "All companies");
  } else await click(p, "Back to Sprints");
  await click(p, "Companies");
  await p.locator(".pathCard").filter({ hasText: "TCS All India" }).click();
  await click(p, "History");
  await p.getByLabel("History window").selectOption("10");
  assert.equal(await p.locator(".yearRow").count(), 10);
  await p.locator(".pathModes button").first().click();
  await click(p, "Start TCS · Foundation skills");
  await p.getByText("Question 1 of 3", { exact: true }).waitFor();
  await click(p, "Submit mock");
  await click(p, "Confirm submission");
  await click(p, "Back to Companies");
  await click(p, "Sprints");
  await click(p, "Start diagnostic");
  await p.getByText("Question 1 of 6", { exact: true }).waitFor();
  await click(p, "Submit mock");
  await click(p, "Confirm submission");
  await click(p, "Open revision plan");
  await button(p, "Print revision plan").waitFor();
  await click(p, "Code lab");
  await click(p, "Choose a pattern");
  await click(p, "Start untimed");
  await click(p, "Reveal reasoning");
  await click(p, "← Back to lab");
  await click(p, "Step forward");
  await p.getByText(/Step 2 of/).waitFor();
  await click(p, "Interview");
  await click(p, "Start rehearsal");
  await click(p, "Finish & compare");
  await button(p, "Print rubric").waitFor();
  await p
    .locator("nav")
    .getByRole("button", { name: "Practice", exact: true })
    .click();
  await p
    .getByText(/1090 available/)
    .first()
    .waitFor();
  await p.getByRole("searchbox").fill("cn");
  await p
    .locator(".catalogue .task")
    .filter({ hasText: "TCP byte streams" })
    .click();
  await p.locator(".prompt h2").waitFor();
  await click(p, "Exit set");
  await click(p, "Subject sets");
  p.on("requestfailed", (r) => console.error("failed", r.url(), r.failure()));
  for (const book of phase14
    ? ["Java", "Networks"]
    : phase13
      ? ["Networks"]
      : ["OOP", "DBMS", "OS", "Networks", "Java", "Python"]) {
    await click(p, book === "Networks" ? "Networks (CN)" : book);
    await click(p, "Start Beginner assessment →");
    await p.getByText("Question 1 of 40", { exact: true }).waitFor();
    await click(p, "Question 40, Unvisited");
    await p.getByRole("radio").first().click();
    await p.locator(".exam[aria-busy=false] input:checked").waitFor();
    const draft = await readMock(p);
    await p.reload();
    await button(p, "Resume mock").waitFor();
    assert.deepEqual(await readMock(p), draft);
    await click(p, "Resume mock");
    await click(p, "Submit mock");
    await click(p, "Confirm submission");
    await p.locator(".oopBreakdown").waitFor();
    assert.equal((await readMock(p)).form, book.toLowerCase() + "-v1-b-all");
    await click(p, "Back to " + book);
  }
  await click(p, "Self-study");
  await click(p, "Start Beginner set");
  await click(p, "Leave set");
  await click(p, "Notes");
  await click(p, "Subject notes");
  await p.locator(".bookCard").first().waitFor();
  await click(p, "Quick revision");
  await p.locator('a[href="/sql/count-after-left-join/"]').click();
  await p.locator("select").selectOption("3");
  await p.getByText("Both counts return 3.", { exact: false }).waitFor();
  await p.locator("article a").click();
  await click(p, "Start challenge");
  await p.locator(".prompt h2").waitFor();
  await click(p, "Exit set");
  // Wait for the committed discard before leaving the challenge route.
  await button(p, "Start challenge").waitFor();
  assert.equal((await readProfile(p)).session, null);
  await p.goto(root);
  await click(p, "Offline & backup");
  await p.getByText("Ready offline").waitFor();
  assert.ok(
    seen.has(root) &&
      seen.has(root + "challenge/placement-01/") &&
      seen.has(root + "sql/count-after-left-join/"),
  );
  await click(p, "Remove pack");
  await p.getByText("No offline copy").waitFor();
  assert.equal(
    await p.evaluate(
      async () =>
        (await caches.keys()).filter((k) => k.startsWith("prepverse-")).length,
    ),
    0,
  );
  await click(p, "Close device settings");
  await p.locator("nav button").filter({ hasText: "Review" }).click();
  await button(p, "Practise early").first().waitFor();
  assert.deepEqual(errors, []);
  console.log({
    upgrade,
    phase3,
    phase4,
    phase5,
    phase6,
    phase14,
    phase13,
    phase12,
    phase11,
    phase10,
    phase7,
    phase9,
    phase8,
    mockColdRestart: true,
    offlineColdRestart: true,
    serverStopped: true,
    cacheResponses: seen.size,
    files: pack.files.length,
    bytes: pack.size,
    version: pack.version,
    failedUpdatePreserved: true,
    removed: true,
    errors,
  });
}
run()
  .catch(async (error) => {
    console.error(error, errors);
    if (context?.pages()[0])
      console.error(
        await context
          .pages()[0]
          .locator("body")
          .innerText()
          .catch(() => ""),
      );
    process.exitCode = 1;
  })
  .finally(async () => {
    await context?.close();
    server.close();
  });
