async (page) => {
  const root = "http://127.0.0.1:4382/";
  const browser = page.context().browser();
  const ctx = await browser.newContext({
    viewport: { width: 1360, height: 900 },
    reducedMotion: "reduce",
  });
  const errors = [];
  const assert = (x, s) => {
    if (!x) throw Error(s);
  };
  const watch = (p) => {
    p.setDefaultTimeout(5000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.on("response", (r) => {
      if (r.status() >= 400 || !r.url().startsWith(root)) errors.push(r.url());
    });
  };
  const a = await ctx.newPage();
  watch(a);
  const button = (name, p = a) => p.getByRole("button", { name, exact: true });
  const click = (name, p = a) => button(name, p).click();
  const show = (s, p = a) => p.getByText(s, { exact: false }).first().waitFor();
  const shot = async (name) => {
    await a.evaluate(() => document.fonts.ready.then(() => true));
    await a.screenshot({
      path: "DOCS/Company-" + name + ".png",
      fullPage: true,
    });
  };
  const resize = (width) => a.setViewportSize({ width, height: 900 });
  const layout = async (name) => {
    for (const w of [320, 390, 768, 811, 900, 960, 1024, 1360]) {
      await resize(w);
      assert(
        await a.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        name + " overflow " + w,
      );
    }
    await a.evaluate(() => (document.documentElement.style.zoom = "200%"));
    assert(
      await a.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      name + " zoom",
    );
    await a.evaluate(() => (document.documentElement.style.zoom = ""));
  };
  const read = (p) =>
    p.evaluate(
      () =>
        new Promise((yes, no) => {
          const req = indexedDB.open("prepverse-study");
          req.onsuccess = () => {
            const db = req.result;
            const get = db
              .transaction("profiles")
              .objectStore("profiles")
              .get("guest");
            get.onsuccess = () => {
              db.close();
              yes(JSON.parse(get.result));
            };
            get.onerror = () => no(get.error);
          };
        }),
    );

  const cards = a.locator(".pathCard");
  const select = async (name) => {
    await cards.filter({ hasText: name }).click();
    await a.locator(".pathHero").waitFor();
  };
  const filter = a.getByLabel("Path type");
  const search = a.getByRole("searchbox");
  try {
    await a.goto(root + "#companies");
    await cards.first().waitFor();
    await layout("directory");
    await shot("hub");
    assert((await cards.count()) === 5, "directory");
    await filter.selectOption("Startup");
    await search.fill("Amazon");
    await show("No matching paths");
    await click("Clear filters");
    assert(
      await search.evaluate((e) => document.activeElement === e),
      "search focus",
    );
    await search.fill("TcS nqt");
    assert((await cards.count()) === 2, "TCS variants");
    await resize(390);
    await shot("filter-phone");
    await resize(1360);
    await cards.first().focus();
    await a.keyboard.press("Enter");
    await show("Foundation covers");
    assert(
      await a
        .locator(".pathHero h2")
        .evaluate((e) => document.activeElement === e),
      "path focus",
    );
    await layout("drills");
    await shot("tcs");
    await click("History");
    await a.getByLabel("History window").selectOption("10");
    assert((await a.locator(".yearRow").count()) === 10, "10 year window");
    await show("A 90-minute campus");
    await layout("history");
    await click("All companies");
    await click("Clear filters");
    await select("iON");
    await show("Cognitive variant");
    await click("History");
    await show("March 2024");
    await show("Official sample");
    await click("All companies");
    await select("Infosys");
    await click("History");
    await show("2027");
    assert((await a.locator(".yearRow").count()) === 5, "5 year window");
    assert(
      (await a.locator('a[href$=".pdf"]').count()) === 3,
      "official samples",
    );
    await shot("history");
    await a.getByLabel("History window").selectOption("10");
    await show("2019 graduates");
    assert(
      await a
        .locator(".archive a")
        .evaluateAll((links) =>
          links.every(
            (l) =>
              l.target === "_blank" &&
              l.rel.includes("noreferrer") &&
              l.href.startsWith("https://"),
          ),
        ),
      "publisher policy",
    );
    await a.emulateMedia({ media: "print" });
    assert(
      (await a.locator(".rail").isHidden()) &&
        (await a.locator(".yearRow").last().isVisible()),
      "print history",
    );
    await a.emulateMedia({ media: "screen" });
    await click("All companies");
    await select("Amazon");
    const before = await read(a);
    await click("Rehearse");
    await a.locator("summary").last().focus();
    await a.keyboard.press("Enter");
    await a.getByRole("checkbox").first().check();
    await show("2 points to revisit");
    await layout("rubric");
    await resize(390);
    await shot("rehearse-phone");
    await resize(1360);
    await a.locator(".rehearsal button:visible").click();
    assert((await a.locator("input:checked").count()) === 0, "checklist reset");
    await click("All companies");
    await select("PostHog");
    await click("Rehearse");
    await a.locator("summary").first().click();
    await show("fifth view");
    assert(
      JSON.stringify(before) === JSON.stringify(await read(a)),
      "rubric wrote progress",
    );
    await click("All companies");
    await select("TCS All India");
    await a.getByLabel("TCS · Foundation skills timer").selectOption("timed");
    await click("Start TCS · Foundation skills");
    await show("Question 1 of 3");
    await click("Next");
    await show("Question 2 of 3");
    await a.getByRole("radio").first().click();
    await a.locator(".exam[aria-busy=false] input:checked").waitFor();
    await click("Flag");
    await show("Flagged");
    const pinned = (await read(a)).mock;
    assert(
      pinned.recipe === "foundation" &&
        pinned.deadline - pinned.started === 300000 &&
        pinned.plan[1].id === "reading.survey",
      "pinning",
    );
    await a.reload();
    await click("Resume mock");
    await show("Flagged");
    assert((await read(a)).mock.deadline === pinned.deadline, "clock drift");
    await click("Submit mock");
    await click("Confirm submission");
    await show("0 of 3 correct");
    const profile = await read(a);
    assert(
      profile.state.attempts.length === 1 &&
        profile.state.pending[0].topic === "reading",
      "grading",
    );
    await click("Back to Companies");
    await show("You missed an earlier example");
    await click("Try one untimed");
    await a.locator(".prompt h2").waitFor();
    const session = (await read(a)).session;
    assert(
      !session.deadline && session.opening.itemId === "reading.exception",
      "suggestion",
    );
    await click("Exit set");
    await show("Foundation covers");
    assert(!errors.length, errors.join(","));
    return {
      paths: 5,
      samples: 3,
      privateRubric: true,
      companyResume: true,
      recommendation: session.opening.itemId,
      errors,
    };
  } finally {
    await ctx.close();
  }
}
