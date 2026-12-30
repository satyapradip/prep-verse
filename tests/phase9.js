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
      path: "DOCS/Study-" + name + ".png",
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
    await button("Choose a pattern").waitFor()
    await a.waitForLoadState("networkidle")
    const startup = await a.evaluate(
      () => performance.getEntriesByType("navigation")[0].loadEventEnd,
    )
    const saved = JSON.stringify(await read(a))
    await button("Choose a pattern").focus()
    await a.keyboard.press("Enter")
    await click("Start untimed")
    const section = a.locator(".recognition")
    await layout("decision")
    await shot("decision")
    await resize(390)
    await shot("decision-phone")
    await resize(1360)
    const names = new Set()
    const prompts = new Set()
    for (let i = 0; i < 16; i++) {
      await show("Decision 1")
      prompts.add(await section.locator(".mystery").innerText())
      assert(
        !(await a.locator(".pathSteps,.labNext,.labIntro").count()),
        "leaked selection",
      )
      const labels = await section.ariaSnapshot()
      assert(
        !/Binary search|Two pointers|Frequency maps|Sliding windows|Prefix sums|Monotonic stacks|Queues|Stacks/i.test(
          labels,
        ),
        "accessibility leak",
      )
      if (i === 0) {
        await click("Hint 1")
        await click("Hint 2")
        await show("Focus on this clue")
      }
      for (let j = 1; j <= 3; j++) {
        await show("Decision " + j)
        await section.locator(".labChoices button").first().click()
      }
      await show("Test the alternative")
      await a.locator(".labNext").waitFor()
      names.add(await section.locator("h3").innerText())
      if (!i) {
        await layout("reveal")
        await shot("solution")
        const initial = await section.locator(".mystery").innerText()
        await click("Retry untimed")
        assert(
          initial === (await section.locator(".mystery").innerText()),
          "retry changed problem",
        )
        await click("Reveal reasoning")
        await show("Unanswered")
      }
      if (i !== 15) await click("Next problem")
    }
    assert(names.size === 8 && prompts.size === 16, "coverage")
    await click("Shuffle again")
    await click("← Back to lab")
    await click("Choose a pattern")
    await click("90 seconds each")
    await a.evaluate(() => {
      const now = Date.now
      Date.now = () => now() + 91000
    })
    await show("Time’s up")
    await click("Trace this pattern")
    await a.locator(".arrayBoard").waitFor()
    await a.locator(".pathSteps button").last().click()
    await click("Step forward")
    await shot("mono")
    await click("Practice")
    await click("Subject sets")
    await layout("subjects")
    await shot("subjects")
    await resize(390)
    await shot("subjects-phone")
    await resize(1360)
    for (const name of [
      "OOP",
      "DSA",
      "DBMS",
      "OS",
      "Networks (CN)",
      "Java",
      "Python",
    ]) {
      await a
        .locator(".bookTabs button")
        .filter({
          hasText: new RegExp("^" + name.replace(" (CN)", "") + "( |$)"),
        })
        .click()
      if (name === "OOP") await click("Self-study")
      await button("Start Beginner set").waitFor()
      assert(
        await a
          .locator(".bookLevels b")
          .allInnerTexts()
          .then(
            (ss) => ss.length === 4 && ss.every((s) => s === "40 questions"),
          ),
        "level sizes",
      )
    }
    await click("OOP")
    await click("Start Beginner set")
    await layout("question")
    for (let i = 1; i <= 40; i++) {
      await show("Question " + i + " of 40")
      assert(
        new Set(
          await a.locator(".subjects .labChoices button").allTextContents(),
        ).size === 4,
        "duplicated choice",
      )
      await a.locator(".subjects .labChoices button").first().click()
      const retry = button("Save for retry & continue")
      if (await retry.count()) await retry.click()
      else if (i === 1) await click("Revisit later")
      else await click("Continue")
    }
    await show("Set complete")
    await click("Retry marked questions")
    await click("Leave set")
    await a.getByLabel("Chapter").selectOption({ label: "Inheritance · 7" })
    for (const label of ["Intermediate", "Advanced", "Pro"]) {
      await a.locator(".bookLevels button").filter({ hasText: label }).click()
      await click("Start " + label + " set")
      await show("Question 1 of 7")
      if (label === "Intermediate")
        await a.locator(".subjects .labChoices button").first().click()
      else {
        await click("Show reference")
        await show("Compare your explanation")
      }
      await click("Leave set")
    }
    await click("Read these notes")
    assert((await a.locator(".bookCard").count()) === 7, "chapter lost")
    await a.getByLabel("Find in notes").fill("diamond")
    await show("Diamond problem")
    await layout("notes")
    await shot("notes")
    await a.evaluate(() => {
      window.print = () => {
        window.printed = true
      }
    })
    await click("Print selection")
    assert(await a.evaluate(() => window.printed), "print")
    await a.emulateMedia({ media: "print" })
    assert(
      !(await a.locator("button:visible").count()) &&
        (await a.locator(".bookCard:visible").count()) === 1,
      "notes print",
    )
    await a.emulateMedia({ media: "screen" })
    await click("Drill Diamond problem →")
    await show("Question 1 of 4")
    await click("Leave set")
    await click("Practise this chapter")
    if ((await button("Self-study").getAttribute("aria-pressed")) === "false")
      await click("Self-study")
    await click("Single inheritance")
    await show("Question 1 of 4")
    await click("Leave set")
    assert(
      saved === JSON.stringify(await read(a)),
      "private practice wrote progress",
    )
    await click("By company")
    for (const [company, title, count] of [
      ["Infosys", "HackWithInfy · Data structures", 3],
      ["Amazon", "Amazon · Event streams", 4],
    ]) {
      await a.locator(".pathCard").filter({ hasText: company }).click()
      await click("Start " + title)
      await show("Question 1 of " + count)
      await click("Submit mock")
      await click("Confirm submission")
      await click("Back to Companies")
      await click("All companies")
    }
    await click("Code lab")
    await click("Choose a pattern")
    await click("Start untimed")
    await click("Reveal reasoning")
    await click("Practise this skill")
    await a.locator(".prompt h2").waitFor()
    assert(!errors.length, errors.join(","))
    return {
      startup,
      patterns: names.size,
      scenarios: prompts.size,
      levels: 4,
      books: 7,
      print: true,
      expiry: true,
      companyDrills: 2,
      errors,
    }
  } finally {
    await ctx.close()
  }
}
