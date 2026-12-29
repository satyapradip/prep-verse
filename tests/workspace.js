async (page) => {
 const clearDB=async p=>p.evaluate(()=>new Promise((resolve,reject)=>{
   const r=indexedDB.deleteDatabase('prepverse-study');r.onsuccess=()=>resolve(true);r.onerror=()=>reject(r.error);
 }));
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  page.setDefaultTimeout(3500);
  const root = "http://127.0.0.1:4382/";
  const b = (name) => page.getByRole("button", { name, exact: true });
  const click = async (name) => b(name).click();
  const nav = async (name) =>
    page.locator("nav button").filter({ hasText: name }).first().click();
  const check = async (text) =>
    page
      .getByText(text, { exact: false })
      .first()
      .waitFor({ state: "visible" });
  const widthCheck = async (name) => {
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
    )
      errors.push("Overflow " + name);
  };
  const choose = async (n) => {
    await page.locator(".choice").nth(n).click();
    await click("Check answer");
  };
  await page.goto(root);
  await page.getByRole("button",{name:"Offline & backup"}).waitFor();await clearDB(page);
  await page.evaluate(() => {
    localStorage.removeItem("prepverse.study.v1");
    localStorage.removeItem("prepverse.study.v2");
  });
  await page.reload();
  await check("Start practice");
  for (const width of [1360, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 868 });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await widthCheck("Home " + width);
    if (width === 1360 || width === 390)
      await page.screenshot({
        path: "DOCS/Workspace-" + width + ".png",
        fullPage: true,
      });
  }
  await click("Start practice");
  await widthCheck("Question");
  await click("I’m stuck");
  await choose(1);
  await check("With a hint");
  await click("Next question");
  await choose(3);
  await click("Next question");
  await choose(2);
  await click("See results");
  await check("2 of 3");
  await click("View review queue");
  await check("Practise early");
  await page.reload();
  await nav("Review");
  await click("Practise early");
  await check("A shop has no deliveries");
  await choose(2);
  await click("See results");
  await click("View review queue");
  await check("Practise early");
  await page.evaluate(() => {
    const start = Date.now();
    Date.now = () => start + 86402000;
  });
  await nav("Today");
  await check("Time for a retry");
  await nav("Review");
  await click("Retry");
  await check("Fresh check");
  await check("room A has two bookings");
  await choose(2);
  await click("See results");
  await click("View review queue");
  await check("Nothing waiting");
  await page.reload();
  await nav("Planner");
  await page.locator(".planHead select").selectOption("Amazon");
  await page.locator(".week button").nth(2).click();
  await click("Revise first topic");
  await click("Reveal answer");
  await check("Practise this topic");
  await click("Next card");
  await check("Reveal answer");
  await nav("Sprints");
  await click("Start a sprint");
  await check("Successive percentages");
  await click("Exit set");
  await nav("Code lab");
  await page.getByLabel("Time per question").selectOption("60");
  await click("Start code set");
  await check("60s left");
  await page.evaluate(() => {
    const start = Date.now();
    Date.now = () => start + 62000;
  });
  await check("Time’s up");
  await choose(1);
  await check("Over time");
  await click("Exit set");
  await page.reload();
  await nav("Planner");
  if ((await page.locator(".planHead select").inputValue()) !== "Amazon")
    errors.push("Target lost");
  for (const width of [320, 768, 1360]) {
    await page.setViewportSize({ width, height: 830 });
    for (const name of [
      "Practice",
      "Recall",
      "Planner",
      "Review",
      "Code lab",
      "Sprints",
      "Notes",
    ]) {
      await nav(name);
      await widthCheck(name + " " + width);
    }
  }
  await clearDB(page);
  await page.evaluate(() => localStorage.setItem("prepverse.study.v2", "{"));
  await page.reload();
  await check("Temporary session");
  await click("Start practice");
  await choose(1);
  if (
    (await page.evaluate(() => localStorage.getItem("prepverse.study.v2"))) !==
    "{"
  )
    errors.push("Damaged storage overwritten");
  await page.evaluate(() => localStorage.removeItem("prepverse.study.v2"));
  await page.reload();
  return errors.length ? errors : "PASS";
}
