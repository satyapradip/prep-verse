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
    p.setDefaultTimeout(9000)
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
      path: "DOCS/Python-" + name + ".png",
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

  const radio = async (i, p = a) => {
    await p.getByRole("radio").nth(i).click()
    await p.locator(".exam[aria-busy=false] input:checked").waitFor()
  }
  const submit = async (p = a) => {
    await click("Submit mock", p)
    await click("Confirm submission", p)
    await p.locator(".oopBreakdown").waitFor()
  }
  const shards = new Set()
  a.on("response", (r) => {
    if (r.url().includes("/python/")) shards.add(r.url())
  })
  const metrics = () =>
    a.evaluate(() => {
      const res = [
        ...performance.getEntriesByType("navigation"),
        ...performance.getEntriesByType("resource"),
      ]
      return [res.length, res.reduce((s, r) => s + r.decodedBodySize, 0)]
    })
  try {
    await ctx.addInitScript(() =>
      Object.defineProperty(window, "BroadcastChannel", { value: undefined }),
    )
    await a.goto(root + "#python")
    await button("Start Beginner assessment →").waitFor()
    await a.waitForLoadState("networkidle")
    const startup = await metrics()
    assert(shards.size === 0, "prefetch")
    await layout("selection")
    await shot("sets")
    await resize(390)
    await shot("sets-phone")
    await resize(1360)
    const saved = JSON.stringify(await read(a))
    await a.route(
      "**/python/syntax-v1.txt",
      (route) => route.fulfill({ body: "invalid", status: 200 }),
      { times: 1 },
    )
    await click("Practise Syntax and indentation untimed · Unseen →")
    await show("Could not verify")
    assert(JSON.stringify(await read(a)) === saved, "corruption changed data")
    await click("Practise Syntax and indentation untimed · Unseen →")
    await click("I’m stuck")
    await click("Show second hint")
    await show("Next step.")
    assert(shards.size === 1, "loaded unrelated files")
    await click("Resume later")
    await a.reload()
    await click("Resume set")
    await show("Next step.")
    await a.locator(".choice").nth(0).click()
    await click("Check answer")
    await show("With a hint")
    await shot("hints")
    await click("Exit set")
    await click("Subject sets")
    await click("Python")
    await show("1 previously seen")
    await a.getByLabel("Assessment timer").selectOption("timed")
    await button("Start Beginner assessment →").focus()
    await a.keyboard.press("Enter")
    await show("Question 1 of 40")
    assert(
      await a
        .locator("#mockPrompt")
        .evaluate((el) => el === document.activeElement),
      "prompt focus",
    )
    assert(shards.size === 7, "form load")
    assert((await a.locator(".jumpGrid button").count()) === 40, "map")
    assert(
      !(await a
        .locator(".wrongReason,.workedReason,.answerNote,.oopLearn")
        .count()),
      "coaching",
    )
    await radio(0)
    await click("Flag")
    await click("Next")
    await click("Skip")
    await radio(0)
    await layout("exam")
    await shot("exam")
    await resize(390)
    await shot("exam-phone")
    await resize(1360)
    const pinned = (await read(a)).mock
    assert(
      pinned.plan[0].repeat &&
        pinned.plan[0].flagged &&
        pinned.plan[1].skipped &&
        pinned.deadline - pinned.started === 3600000,
      "clock or draft",
    )
    await a.reload()
    await a.route("**/python/modules-v1.txt", route=>route.fulfill({body:"truncated",status:200}),{times:1})
    await click("Resume mock")
    await show("Could not verify")
    assert(JSON.stringify((await read(a)).mock)===JSON.stringify(pinned),"failed resume mutated draft")
    await click("Resume mock")
    await show("Question 3 of 40")
    await a.evaluate(() => {
      const now = Date.now
      window.tick = (n) => (Date.now = () => now() + n)
      window.tick(-120000)
    })
    await show("Check your clock")
    await a.evaluate(() => window.tick(0))
    await show("Question 3 of 40")
    const before = await read(a)
    await a.evaluate(() => {
      const put = IDBObjectStore.prototype.put
      IDBObjectStore.prototype.put = function (...args) {
        IDBObjectStore.prototype.put = put
        throw new DOMException("Quota", "QuotaExceededError")
      }
    })
    await click("Submit mock")
    await click("Confirm submission")
    await show("Storage is full")
    assert(
      JSON.stringify(before) === JSON.stringify(await read(a)),
      "failed grade",
    )
    await click("Question 40, Unvisited")
    await radio(0)
    const b = await ctx.newPage()
    watch(b)
    await b.goto(root)
    await click("Resume mock", b)
    await show("Question 40 of 40", b)
    await click("Previous")
    await show("Another tab changed progress")
    await click("Refresh progress")
    await click("Resume mock")
    const reopened = (await read(a)).mock
    assert(
      reopened.deadline === pinned.deadline &&
        reopened.index === 39 &&
        reopened.plan[0].flagged,
      "reopen",
    )
    await b.close()
    await click("Question 2, Skipped")
    await radio(2)
    await submit()
    await show("3 of 40 correct")
    const graded = await read(a)
    assert(
      graded.state.attempts.length === 5 && graded.state.pending.length === 1,
      "grade",
    )
    await a.locator(".solutions summary").nth(2).click()
    await a.locator(".wrongReason").waitFor()
    await a.locator(".oopBreakdown summary").click()
    assert((await a.locator(".oopBreakdown dt").count()) === 40, "topics")
    await layout("report")
    await a.evaluate(() => window.scrollTo(0, 0))
    await a.screenshot({ path: "DOCS/Python-report.png" })
    await a
      .locator(".solutions details")
      .nth(2)
      .screenshot({ path: "DOCS/Python-solution.png" })
    await a.emulateMedia({ media: "print" })
    assert(
      (await a.locator(".solutions").isHidden()) &&
        (await a.locator(".evidence").isVisible()),
      "print leak",
    )
    await a.emulateMedia({ media: "screen" })
    await a.reload()
    await a.route(
      "**/python/pyruntime-v1.txt",
      (route) => route.fulfill({ body: "wrong version", status: 200 }),
      { times: 1 },
    )
    await click("View last mock report")
    await show("Saved report retained")
    assert(
      JSON.stringify(await read(a)) === JSON.stringify(graded),
      "missing text mutated history",
    )
    await click("Retry solutions")
    await show("3 of 40 correct")
    assert(JSON.stringify(await read(a)) === JSON.stringify(graded), "rescore")
    await click("Practise untimed")
    await a.locator(".prompt h2").waitFor()
    assert(
      (await read(a)).session.opening.itemId === "syntax.ops-i",
      "wrong recommended item",
    )
    await click("Exit set")
    await click("View last mock report")
    await click("Open revision plan")
    await button("Print revision plan").waitFor()
    await show("Python names and control flow")
    await click("Notes")
    await click("Subject notes")
    await click("Python")
    await a.getByLabel("Find in notes").fill("JSON and CSV")
    await show("JSON and CSV")
    await shot("note")
    await a.emulateMedia({ media: "print" })
    assert(await a.locator(".bookCard:visible").count()===1, "print selection")
    await a.emulateMedia({ media: "screen" })
    await click("Graded practice · JSON and CSV →")
    await a.locator(".prompt h2").waitFor()
    assert(
      (await read(a)).session.opening.itemId === "pyfiles.formats-i",
      "note link",
    )
    await click("Exit set")
    await click("Practice")
    await click("Subject sets")
    await click("Python")
    await a
      .getByRole("combobox", { name: "Chapter", exact: true })
      .selectOption({ label: "Containers · 5" })
    await a.locator(".bookLevels button").nth(2).click()
    await click("Start Advanced assessment →")
    await show("Question 1 of 5")
    await layout("intersection")
    await click("Question 3, Unvisited")
    await show("Question 3 of 5")
    await show("method call")
    await show("Saved on this browser")
    await shot("intersection")
    await submit()
    await click("Back to Python")
    await a
      .getByRole("combobox", { name: "Topic", exact: true })
      .selectOption({ label: "Dictionary" })
    await show("Dictionary · One question at each level")
    await click("Start topic assessment →")
    await show("Question 1 of 4")
    assert(
      (await read(a)).mock.plan.every((x) =>
        x.id.startsWith("sequences.dict-"),
      ),
      "topic mismatch",
    )
    await submit()
    await click("Back to Python")
    for (const l of ["Intermediate", "Advanced", "Pro"]) {
      await a.locator(".bookLevels button").filter({ hasText: l }).click()
      await click("Start " + l + " assessment →")
      await show("Question 1 of 40")
      await submit()
      await click("Back to Python")
    }
    await click("Start Beginner assessment →")
    for (let i = 0; i < 40; i++) {
      await show("Question " + (i + 1) + " of 40")
      await radio("ABCD".indexOf("ACDBCACBBBDDDACCADDCABBBCADACDBCADBBCDAA"[i]))
      if (i < 39) await click("Next")
    }
    await click("Finish mock")
    await click("Confirm submission")
    await show("40 of 40 correct")
    assert((await read(a)).state.attempts.length === 45, "full grade")
    await click("Back to Python")
    await a.getByLabel("Learning timer").selectOption("60")
    await click("Practise Syntax and indentation 60s · Repeat →")
    await show("s left")
    await a.evaluate(() => {
      const now = Date.now
      Date.now = () => now() + 61000
    })
    await show("Time’s up")
    await a.locator(".choice").nth(0).click()
    await click("Check answer")
    await show("Over time")
    await click("Exit set")
    await click("Offline & backup")
    const history = JSON.stringify(await read(a))
    await a.getByLabel("Choose backup").setInputFiles({
      name: "invalid.json",
      mimeType: "application/json",
      buffer: Buffer.from('{"version":4,"state":{"seen":["syntax.unknown"]}}')
    })
    await show("Invalid or incompatible backup")
    assert(JSON.stringify(await read(a))===history,"bad import mutated Python progress")
    await click("Close device settings")

    const temporary = await browser.newContext()
    try {
      await temporary.addInitScript(() =>
        Object.defineProperty(window, "indexedDB", { value: undefined }),
      )
      const offline = await temporary.newPage()
      watch(offline)
      await offline.goto(root+"#python-notes")
      await show("Temporary session",offline)
      await offline.getByLabel("Find in notes").fill("Generators and yield")
      await click("Graded practice · Generators and yield →",offline)
      await offline.locator(".prompt h2").waitFor()
      await offline.locator(".choice").first().click()
      await click("Check answer",offline)
      await offline.locator(".answerNote").waitFor()
      await offline.reload()
      await show("Temporary session",offline)
      assert(await button("Resume set",offline).count()===0,"temporary data persisted")
    } finally {
      await temporary.close()
    }
    assert(!errors.length, errors.join(","))
    return {
      startup,
      forms: 4,
      topic: true,
      chapter: true,
      hints: true,
      shards: shards.size,
      failedGrade: true,
      conflict: true,
      fullGrade: true,
      missingIndexedDB: true,
      invalidImport: true,
      widths: [320, 390, 768, 811, 900, 960, 1024, 1360],
      zoom: 200,
      errors,
    }
  } finally {
    await ctx.close()
  }
}
