async page=>{
 const root="http://127.0.0.1:4382/";
 const browser=page.context().browser();
 const ctx=await browser.newContext({viewport:{width:1360,height:900},reducedMotion:"reduce"});
 const errors=[];
 const assert=(x,s)=>{if(!x)throw Error(s)};
 const watch=p=>{
 p.setDefaultTimeout(5000);
 p.on("pageerror",e=>errors.push(e.message));
 p.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
 p.on("response",r=>{if(r.status()>=400||!r.url().startsWith(root))errors.push(r.url())});
 };
 const a=await ctx.newPage();watch(a);
 const button=(name,p=a)=>p.getByRole("button",{name,exact:true});
 const click=(name,p=a)=>button(name,p).click();
 const show=(s,p=a)=>p.getByText(s,{exact:false}).first().waitFor();
 const shot=async name=>{await a.evaluate(()=>document.fonts.ready.then(()=>true));await a.screenshot({path:"DOCS/Mock-"+name+".png",fullPage:true})};
 const resize=width=>a.setViewportSize({width,height:900});
 const layout=async name=>{
  for(const w of [320,390,768,1360]){
   await resize(w);
   assert(await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+" overflow "+w);
  }
  await a.evaluate(()=>document.documentElement.style.zoom="200%");
  assert(await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+" zoom");
  await a.evaluate(()=>document.documentElement.style.zoom="");
 };
 const read=p=>p.evaluate(()=>new Promise((yes,no)=>{
  const req=indexedDB.open("prepverse-study");
  req.onsuccess=()=>{const db=req.result;const get=db.transaction("profiles").objectStore("profiles").get("guest");
  get.onsuccess=()=>{db.close();yes(JSON.parse(get.result))};get.onerror=()=>no(get.error)}
 }));
 const choose=async (i,p=a)=>{
  await p.getByRole("radio").nth(i).click();
  await p.locator(".exam[aria-busy=false] input:checked").waitFor();
  assert(await p.getByRole("radio").nth(i).isChecked(),"choice not committed")
 };
 try{
 await a.goto(root);await a.locator("nav").getByRole("button",{name:"Planner"}).click();await click("Build a mock");
 await show("Round preview");await layout("builder");
 await shot("builder");
 await click("Back to Sprints");
 await click("Build a mock");
 await a.getByRole("button",{name:/Backend developer/}).click();
 await show("Java · DBMS");
 await a.getByRole("button",{name:/Custom mock/}).click();
 assert(await button("Start mock").isDisabled(),"empty mock enabled");
 await click("SQL");await a.getByRole("combobox",{name:"Questions",exact:true}).selectOption("8");await show("Only 5 fit");
 await a.getByLabel("Round timer").selectOption("timed");
 await a.getByLabel("Minutes").fill("0");
 assert(await button("Start mock").isDisabled(),"zero minutes");
 await a.getByLabel("Minutes").fill("5");
 await resize(390);await shot("custom-phone");await resize(1360);
 await a.getByRole("button",{name:/Placement mix/}).click();
 await click("Start mock");await show("Question 1 of 5");
 await click("Hide timer");await click("Show timer");
 await a.getByRole("radio").first().focus();
 await a.keyboard.press("Space");
 await a.locator("input:checked").waitFor();
 await a.keyboard.press("ArrowDown");
 await a.locator("label.chosen").filter({hasText:"B"}).waitFor();
 await click("Flag");await show("Flagged");
 await layout("exam");
 await shot("exam");await resize(390);await shot("exam-phone");await resize(1360);
 await click("Next");await show("Question 2 of 5");
 await click("Skip");await show("Question 3 of 5");
 await choose(1);
 await click("Clear answer");await show("1 answered · 4 unanswered");
 await click("Question 2, Skipped");
 await choose(0);
 await click("Question 1, Answered, flagged");
 await button("Flagged").waitFor();
 assert(await a.getByRole("radio").nth(1).isChecked(),"arrow-key selection lost");
 assert(!(await a.locator(".workedReason,.wrongReason,.solutions,.answerNote").count()),"early answers");
 assert(!/I’m stuck|correct answer|Music Club survives|Sketch the row/i.test(await a.locator("body").innerText()),"early coaching");
 const saved=await read(a);
 assert(!saved.state.attempts.length&&saved.state.seen.length===3,"premature grade or exposure");
 await click("Resume later");await show("Continue your mock");
 await a.reload();await click("Resume mock");await show("Question 1 of 5");
 assert((await read(a)).mock.deadline===saved.mock.deadline,"deadline changed");
 await click("Submit mock");await click("Keep working");await click("Submit mock");
 await show("3 unanswered · 1 flagged");await shot("confirm");
 await click("Confirm submission");await a.locator(".reportBanner").waitFor();
 const result=await read(a);
 assert(result.mock.submitted&&result.state.attempts.length===2,"missing submission");
 assert(result.state.attempts.filter(x=>x.correct).length===1&&result.state.pending[0].topic==="aptitude","incorrect grading");
 await a.locator("summary").nth(1).click();await a.locator(".wrongReason:visible").waitFor();await a.locator(".workedReason:visible").waitFor();
 await layout("report");await shot("report");await resize(390);await shot("report-phone");await resize(1360);
 await a.emulateMedia({media:"print"});
 assert(await a.locator(".solutions").isHidden()&&await a.locator(".reportBanner").isVisible(),"print");
 await a.emulateMedia({media:"screen"});
 await a.reload();await click("Offline & backup");
 const download=a.waitForEvent("download");
 await click("Export JSON");
 const path=await (await download).path();
 await click("Close device settings");
 const second=await browser.newContext();
 try{
 const b=await second.newPage();watch(b);
 await b.goto(root);await click("Offline & backup",b);
 await b.locator("input[type=file]").setInputFiles(path);
 await click("Confirm restore",b);await show("Progress restored",b);
 const imported=await read(b);
 assert(!imported.mock&&imported.state.attempts.length===2&&imported.state.pending.length===1,"mock backup lost attempts or leaked report");
 b.once("dialog",d=>d.accept());await click("Undo restore",b);await show("Restore undone",b);
 const undone=await read(b);
 assert(!undone.state.attempts.length&&undone.state.seen.length===5,"undo lost exposure");
 }finally{await second.close()}
 await click("View last mock report");await click("Practise untimed");
 await a.locator(".prompt").waitFor();await click("Exit set");
 await click("Sprints");await click("Last report");await show("1 of 5 correct");
 await click("Back to Sprints");await click("Build a mock");await click("Start mock");
 await click("Resume later");
 a.once("dialog",d=>d.dismiss());await click("Discard mock");await show("Resume mock");
 a.once("dialog",d=>d.accept());await click("Discard mock");await a.locator(".mockSaved").waitFor({state:"hidden"});
 assert((await read(a)).state.attempts.length===2,"discard graded");
 await click("Sprints");await click("Build a mock");
 await a.getByRole("button",{name:/Custom mock/}).click();
 for(const name of ["SQL","Aptitude","DSA","JavaScript","OS","DBMS","Networks","OOP","Java","Python"])await click(name);
 await a.getByRole("combobox",{name:"Questions",exact:true}).selectOption("24");
 const exposures=(await read(a)).state.seen.length;
 assert(exposures===7,"visited exposure count "+exposures);
 await show("24 questions · 0 repeats");
 await click("Start mock");await show("Question 1 of 24");
 await layout("full map");await click("Question 24, Unvisited");await show("Question 24 of 24");
 await click("Finish mock");await click("Confirm submission");await show("0 of 24 correct");
 assert(await a.locator("details").count()===24&&(await read(a)).state.attempts.length===2,"full blank set affected scores");
 assert(!errors.length,errors.join(","));
 return {mockBackup:true,fullMap:true,builder:true,keyboard:true,revisit:true,resume:true,print:true,confirmed:true,discard:true,widths:[320,390,768,1360],zoom:200,errors};
 }finally{await ctx.close()}
}
