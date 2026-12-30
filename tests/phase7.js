async (page) => {
  const root = "http://127.0.0.1:4382/"
  const browser = page.context().browser()
  const ctx = await browser.newContext({
    viewport: { width: 1360, height: 900 },
    reducedMotion: "reduce",
  })
  const errors = []
  const assert = (x, s) => {
    if (!x) throw Error(s)
  }
  const watch = (p) => {
    p.setDefaultTimeout(5000)
    p.on("pageerror", (e) => errors.push(e.message))
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text())
    })
    p.on("response", (r) => {
      if (r.status() >= 400 || !r.url().startsWith(root)) errors.push(r.url())
    })
  }
  const a = await ctx.newPage()
  watch(a)
  const button = (name, p = a) => p.getByRole("button", { name, exact: true })
  const click = (name, p = a) => button(name, p).click()
  const show = (s, p = a) => p.getByText(s, { exact: false }).first().waitFor()
  const shot = async (name) => {
    await a.evaluate(() => document.fonts.ready.then(() => true))
    await a.screenshot({
      path: "DOCS/Diagnostic-" + name + ".png",
      fullPage: true,
    })
  }
  const resize = (width) => a.setViewportSize({ width, height: 900 })
  const layout = async (name) => {
    for (const w of [320, 390, 768, 811, 900, 960, 1024, 1360]) {
      await resize(w)
      assert(
        await a.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        name + " overflow " + w,
      )
    }
    await a.evaluate(() => (document.documentElement.style.zoom = "200%"))
    assert(
      await a.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      name + " zoom",
    )
    await a.evaluate(() => (document.documentElement.style.zoom = ""))
  }
  const read = (p) =>
    p.evaluate(
      () =>
        new Promise((yes, no) => {
          const req = indexedDB.open("prepverse-study")
          req.onsuccess = () => {
            const db = req.result
            const get = db
              .transaction("profiles")
              .objectStore("profiles")
              .get("guest")
            get.onsuccess = () => {
              db.close()
              yes(JSON.parse(get.result))
            }
            get.onerror = () => no(get.error)
          }
        }),
    )

  try {
    await a.goto(root + "#diagnostic")
    await show("Placement diagnostic")
    await layout("entry")
    await a.getByLabel("Diagnostic timer").selectOption("timed")
    await shot("entry")
    await resize(390)
    await shot("phone")
    await resize(1360)
    await button("Start diagnostic").focus()
    await a.keyboard.press("Enter")
    await show("Question 1 of 6")
    assert(
      !(await a.locator(".solutions,.answerNote").count()),
      "early answers",
    )
    const start = await read(a)
    assert(
      start.mock.deadline - start.mock.started === 540000 &&
        start.mock.preset === "diagnostic",
      "timing",
    )
    const select = async (i) => {
      await a.getByRole("radio").nth(i).click()
      await a.locator(".exam[aria-busy=false] input:checked").waitFor()
    }
    await select(0)
    await click("Flag")
    await show("Flagged")
    await click("Next")
    await show("Question 2 of 6")
    await click("Skip")
    await show("Question 3 of 6")
    await select(1)
    await a.reload()
    await click("Resume mock")
    await show("Question 3 of 6")
    assert(
      (await read(a)).mock.deadline === start.mock.deadline,
      "deadline reset",
    )
    await click("Next")
    await show("Question 4 of 6")
    await select(0)
    await click("Next")
    await show("Question 5 of 6")
    await select(2)
    await click("Submit mock")
    await click("Confirm submission")
    await show("Your diagnostic by area")
    assert(
      (await a.locator(".areaReport .areaGrid>div").count()) === 3,
      "missing evidence",
    )
    const report = await read(a)
    assert(
      report.state.attempts.length === 4 && report.state.pending.length === 2,
      "blank or wrong grade",
    )
    await layout("area results")
    await shot("report")
    await resize(390)
    await shot("report-phone")
    await resize(1360)
    await click("Open revision plan")
    await show("Your revision plan")
    await show("Fresh check due")
    await layout("revision")
    await shot("revision")
    await resize(390)
    await shot("revision-phone")
    await resize(1360)
    await a.evaluate(() => {
      window.print = () => {
        window.printed = true
      }
    })
    await click("Print revision plan")
    assert(await a.evaluate(() => window.printed), "no print")
    await a.emulateMedia({ media: "print" })
    assert(
      !(await a.locator("button:visible").count()) &&
        (await a.locator(".revision li:visible").count()) >= 3,
      "print visibility",
    )
    await shot("print")
    await a.emulateMedia({ media: "screen" })
    assert(
      JSON.stringify((await read(a)).state) === JSON.stringify(report.state),
      "printing affected exposure",
    )
    await a.evaluate(() => {
      const t = Date.now
      Date.now = () => t() + 86401000
    })
    await click("Back to Planner")
    await click("Open revision plan")
    await show("Due now")
    await a.locator(".revision .cta").first().click()
    await a.locator(".prompt h2").waitFor()
    assert(
      (await read(a)).session.opening.kind === "fresh",
      "due check not issued",
    )
    await click("Exit set")
    await click("Sprints")
    await click("Start diagnostic")
    await show("Question 1 of 6")
    assert((await read(a)).mock.deadline === null, "untimed became timed")
    await click("Submit mock")
    await click("Confirm submission")
    await show("0 of 6 correct")
    assert(
      (await read(a)).state.attempts.length === 4,
      "blank answers created attempts",
    )
    await click("Back to Sprints")
    await click("Practice")
    const search = a.getByRole("searchbox")
    for (const name of [
      "Averages",
      "Time and work",
      "Passage structure",
      "Sentence clarity",
      "Ordering constraints",
      "Data sufficiency",
    ]) {
      await search.fill(name)
      await a
        .locator(".catalogue .task")
        .filter({ hasText: name })
        .first()
        .waitFor()
    }
    await click("Companies")
    await a.locator(".pathCard").filter({ hasText: "TCS All India" }).click()
    await click("Start TCS · Applied practice")
    await show("Question 1 of 3")
    assert(
      (await read(a)).mock.plan.map((q) => q.id.split(".")[0]).join() ===
        "mean,structure,ordering",
      "TCS mix",
    )
    await click("Submit mock")
    await click("Confirm submission")
    await click("Back to Companies")
    await click("All companies")
    await a.locator(".pathCard").filter({ hasText: "TCS iON" }).click()
    await click("Start iON · Skills mix")
    await show("Question 1 of 3")
    assert(
      (await read(a)).mock.plan.map((q) => q.id.split(".")[0]).join() ===
        "work,clarity,sufficiency",
      "iON mix",
    )
    await click("Submit mock")
    await click("Confirm submission")
    await click("Back to Companies")
    await click("Sprints")
    const saved = await read(a)
    await a.evaluate(() => {
      const original = IDBObjectStore.prototype.put
      IDBObjectStore.prototype.put = function () {
        IDBObjectStore.prototype.put = original
        throw new DOMException("Full", "QuotaExceededError")
      }
    })
    await click("Start diagnostic")
    await show("Storage is full")
    assert((await read(a)).token === saved.token, "failed start changed state")
    await a.getByLabel("Diagnostic timer").selectOption("timed")
    await click("Start diagnostic")
    await show("Question 1 of 6")
    await select(0)
    const retry = (await read(a)).mock
    const b = await ctx.newPage()
    watch(b)
    await b.addInitScript(() => {
      const real = Date.now
      Date.now = () => real() + 86401000
    })
    await b.goto(root)
    await click("Resume mock", b)
    await show("Question 1 of 6", b)
    assert((await read(b)).mock.deadline === retry.deadline, "takeover reset")
    await show("Another tab changed progress")
    await b.evaluate((deadline) => {
      Date.now = () => deadline + 1
    }, retry.deadline)
    await show("Time expired", b)
    const expired = await read(b)
    assert(
      expired.state.attempts.length === 5 &&
        expired.state.attempts[0].at === retry.deadline,
      "expiry grading",
    )
    assert(
      (await b.locator("dd").allTextContents()).slice(2).join() === "0,5",
      "timeout count",
    )
    await b.reload()
    await show("View last mock report", b)
    assert((await read(b)).state.attempts.length === 5, "duplicate expiry")
    assert(!errors.length, errors.join(","))
    return {
      timed: true,
      untimed: true,
      revision: true,
      print: true,
      companyMixes: 2,
      failedWrite: true,
      takeover: true,
      expiry: true,
      errors,
    }
  } finally {
    await ctx.close()
  }
}
