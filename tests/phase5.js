async page=>{
 const root="http://127.0.0.1:4382/";
 const ctx=await page.context().browser().newContext({viewport:{width:1360,height:940},reducedMotion:"reduce"});
 const a=await ctx.newPage();a.setDefaultTimeout(6000);
 const errors=[];
 a.on("pageerror",e=>errors.push(e.message));
 a.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
 a.on("response",r=>{if(!r.url().startsWith(root)||r.status()>=400)errors.push(r.url())});
 const check=(value,label)=>{if(!value)throw Error(label)};
 const btn=name=>a.getByRole("button",{name,exact:true});
 const click=name=>btn(name).click();
 const show=s=>a.getByText(s,{exact:false}).first().waitFor();
 const shot=async name=>{
  await a.evaluate(()=>document.fonts.ready.then(()=>true));
  await a.screenshot({path:"DOCS/"+name+".png",fullPage:true});
 };
 const resize=width=>a.setViewportSize({width,height:930});
 const layout=async name=>{
  for(const w of [320,390,768,1360]){
   await resize(w);
   check(await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+" overflow at "+w);
  }
  await a.evaluate(()=>document.documentElement.style.zoom="200%");
  check(await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+" zoom");
  await a.evaluate(()=>document.documentElement.style.zoom="");
 };
 const search=a.getByRole("searchbox");
 const filter=a.getByRole("combobox",{name:"Subject",exact:true});
 const read=()=>a.evaluate(()=>new Promise((yes,no)=>{
  const req=indexedDB.open("prepverse-study");req.onsuccess=()=>{
  const db=req.result;const get=db.transaction("profiles").objectStore("profiles").get("guest");
  get.onsuccess=()=>{db.close();yes(JSON.parse(get.result))};get.onerror=()=>no(get.error)}
 }));
 try{
  await a.goto(root+"#practice");
  await show("1090 available · 1090 unseen");
  await filter.selectOption("DSA");await show("40 available · 40 unseen");
  check(await a.locator(".skillGoal").count()===8,"wrong number of DSA goals");
  await shot("Coverage-dsa");
  const ids=[];
  for(let i=0;i<5;i++){
   await filter.selectOption("SQL");
   await show("5 available · "+(5-i)+" unseen");
   await click("Try an unseen question");
   await a.locator(".prompt h2").waitFor();
   const id=(await read()).session.opening.itemId;
   ids.push(id);
   if(i===0){
    await a.locator(".choice").first().click();await click("Check answer");
    await a.locator(".answerNote").waitFor();
   }
   if(i===2){await resize(390);await shot("New-question-phone");await resize(1360)}
   await click("Exit set");
   if(i===0){await show("You missed an earlier example");await shot("Personalised-practice")}
  }
  check(new Set(ids).size===5,"premature repeat");
  await filter.selectOption("SQL");await show("All examples seen");
  await layout("empty pool");await resize(390);await shot("Coverage-exhausted");await resize(1360);
  await click("Explore other subjects");check(await search.evaluate(el=>document.activeElement===el),"focus lost");
  await show("1090 available · 1085 unseen");
  await filter.selectOption("SQL");await click("Try a repeat");await show("Repeat practice");
  check((await read()).session.opening.itemId!==ids[4],"immediate repeat");
  await click("Exit set");await click("Sprints");
  const plans=[];
  for(let i=0;i<2;i++){
   await click("Build a mock");
   await a.getByRole("button",{name:/Custom mock/}).click();
   await click("SQL");await a.getByRole("combobox",{name:"Questions"}).selectOption("2");
   await show("2 questions · 2 repeats");await show("5 available · 0 unseen");
   await a.locator(".skillPreview summary").focus();await a.keyboard.press("Enter");await show("Count real matches");
   if(!i){await layout("preview");await shot("Mock-repeat")}
   await click("Start mock");await show("Question 1 of 2");
   const plan=(await read()).mock.plan;
   check(plan.every(q=>ids.includes(q.id)&&q.repeat),"reserved or hidden repeat");
   plans.push(plan.map(p=>p.id));
   await click("Submit mock");await click("Confirm submission");await show("0 of 2 correct");await click("Back to Sprints");
  }
  check(!plans[1].some(id=>plans[0].includes(id)),"back-to-back mock repeats");
  await click("Build a mock");
  await show("Outside this round");
  // Placement covers SQL, Aptitude, DSA, OS and Networks. Only SQL was opened.
  await show("395 available · 390 unseen");
  const profile=await read();
  check(profile.state.pending.length===1&&profile.state.attempts.length===1,"blanks changed learning history");
  check(!errors.length,errors.join(","));
  return {distinct:ids.length,repeatPlans:plans,unseen:1085,errors};
 }finally{await ctx.close()}
}
