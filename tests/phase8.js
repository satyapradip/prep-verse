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
      path: "DOCS/Lab-" + name + ".png",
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
    await a.goto(root + "#code")
    await button("Step forward").waitFor()
    await a.waitForLoadState("networkidle")
    const startup = await a.evaluate(
      () => performance.getEntriesByType("navigation")[0].loadEventEnd,
    )
    const state = JSON.stringify(await read(a))
    const pattern = (i) => a.locator(".pathSteps button").nth(i)
    const input = a.getByLabel("Trace input")
    const step = button("Step forward")
    await layout("trace")
    await shot("trace")
    await resize(390)
    await shot("phone")
    await resize(1360)
    await button("high → 3").focus()
    await a.keyboard.press("Space")
    await show("high → 3")
    await step.focus()
    await a.keyboard.press("Enter")
    await show("Step 1 · Correct.")
    assert(
      await step.evaluate((b) => getComputedStyle(b).outlineWidth === "3px"),
      "focus",
    )
    await click("Step back")
    await show("Step 1 of 3")
    await click("Step forward")
    await click("Reset trace")
    assert(await button("Step back").isDisabled(), "reset")
    for (let i = 0; i < 8; i++) {
      await pattern(i).click()
      for (const test of ["example", "edge", "empty"]) {
        await input.selectOption(test)
        let n = 0
        while (await step.count()) {
          assert(++n <= 9, "unbounded")
          await a.locator(".labChoices button").first().click()
          await step.click()
          if (i === 2 && test === "example" && n === 3) await shot("counts")
        }
        await show("Trace complete")
        if (test === "example") assert(n > 0, "no trace")
        if (test === "edge" && i === 3) await show("Largest pair sum: -11")
      }
    }
    await click("Return to start")
    await show("Which bound moves?")
    await pattern(3).click()
    await click("Interview")
    await layout("intro")
    await a.getByLabel("Interview timer").selectOption("timed")
    await click("Start rehearsal")
    await click("Show hint 1")
    await click("Show hint 2")
    assert(await button("Both hints shown").isDisabled(), "hint limit")
    await layout("rehearsal")
    await shot("rehearsal")
    await a.evaluate(() => {
      const real = Date.now
      Date.now = () => real() + 301000
    })
    await show("Time’s up")
    await show("2 of 2 hints used")
    await click("Retry untimed")
    await button("Show hint 1").waitFor()
    assert(
      (await a.getByRole("timer").innerText()) === "Untimed",
      "retry clock",
    )
    await click("Finish & compare")
    await show("0 of 2 hints used")
    await a.locator(".interview input").first().check()
    await layout("rubric")
    await resize(390)
    await shot("rubric-phone")
    await resize(1000)
    await a.evaluate(() => {
      window.print = () => {
        window.printed = true
      }
    })
    await click("Print rubric")
    assert(await a.evaluate(() => window.printed), "print action")
    await a.emulateMedia({ media: "print" })
    assert(
      !(await a.locator("button:visible").count()) &&
        (await a.locator(".interview label:visible").count()) === 5,
      "print content",
    )
    await shot("print")
    await a.emulateMedia({ media: "screen" })
    await resize(1360)
    await click("Timer options")
    for (let i = 0; i < 8; i++) {
      await pattern(i).click()
      await click("Start rehearsal")
      await click("Finish & compare")
      assert(
        !(await a.locator(".interview input:checked").count()),
        "ratings leaked",
      )
      await show("Reference approach")
    }
    assert(
      state === JSON.stringify(await read(a)),
      "self-check mutated profile",
    )
    await pattern(4).click()
    await click("Practise Prefix sums")
    await a.locator(".prompt h2").waitFor()
    assert(
      (await read(a)).session.opening.itemId === "prefix.boundary",
      "practice",
    )
    await a.locator(".choice").first().click()
    await click("Check answer")
    await a.locator(".answerNote").waitFor()
    await click("Exit set")
    await show("You missed an earlier example")
    await a.evaluate(() => {
      const real = Date.now
      Date.now = () => real() + 86401000
    })
    await click("Code lab")
    await click("Start fresh check")
    await a.locator(".prompt h2").waitFor()
    assert((await read(a)).session.opening.kind === "fresh", "review")
    await click("Exit set")
    await click("Companies")
    for (const [company, name, plan] of [
      ["Infosys", "HackWithInfy · Array patterns", "frequency,window,prefix"],
      [
        "Amazon",
        "Amazon · Sequence practice",
        "pointers,frequency,window,prefix",
      ],
    ]) {
      await a.locator(".pathCard").filter({ hasText: company }).click()
      await click("Start " + name)
      await show("Question 1 of")
      assert(
        (await read(a)).mock.plan.map((q) => q.id.split(".")[0]).join() ===
          plan,
        "company mix",
      )
      await click("Submit mock")
      await click("Confirm submission")
      await click("Back to Companies")
      await click("All companies")
    }
    await click("Planner")
    await click("Next week")
    await shot("week")
    await click("Previous week")
    await show("Days 1–7")
    assert(!errors.length, errors.join(","))
    return {
      startup,
      traces: 24,
      rehearsals: 8,
      expiry: true,
      print: true,
      reviews: true,
      companies: 2,
      errors,
    }
  } finally {
    await ctx.close()
  }
}
