async page=>{
 const root='http://127.0.0.1:4382/';
 const context=await page.context().browser().newContext({viewport:{width:1360,height:900},reducedMotion:'reduce'});
 const p=await context.newPage();
 const errors=[];
 p.setDefaultTimeout(5000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 p.on('response',r=>{if(!r.url().startsWith(root)||r.status()>=400)errors.push(r.url())});
 const assert=(v,message)=>{if(!v)throw Error(message)};
 const button=name=>p.getByRole('button',{name,exact:true});
 const click=name=>button(name).click();
 const nav=name=>p.locator('nav button').filter({hasText:name}).click();
 const show=text=>p.getByText(text,{exact:false}).first().waitFor();
 const shot=async name=>{
  await p.evaluate(()=>document.fonts.ready.then(()=>true));
  await p.screenshot({path:'DOCS/'+name+'.png',fullPage:true});
 };
 const checkWidth=async label=>{
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),label+" overflow");
 };
 const resize=async width=>p.setViewportSize({width,height:900});
 const gradient=async el=>el.evaluate(e=>getComputedStyle(e).backgroundImage);
 const ink=async el=>el.evaluate(e=>getComputedStyle(e).color);
 const search=p.getByRole('searchbox');
 const task=name=>p.locator('.catalogue .task').filter({hasText:name});
 try{
  await p.goto(root);
  await button('Start practice').waitFor();
  await p.waitForLoadState('networkidle');
  const network=await p.evaluate(()=>{
   const entries=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')];
   return {requests:entries.length,decodedBytes:entries.reduce((s,x)=>s+x.decodedBodySize,0)};
  });
  const primary=await gradient(button('Start practice'));
  assert(primary.includes("rgb(23, 71, 52)")&&primary.includes("rgb(57, 102, 77)"),'sage gradient missing');
  const ratios=[[23,71,52],[40,86.5,64.5],[57,102,77]].map(channels=>{
   const [r,g,b]=channels.map(c=>((c/255+.055)/1.055)**2.4);
   return +(1.05/(.05+.2126*r+.7152*g+.0722*b)).toFixed(2);
  });
  assert(Math.min(...ratios)>=4.5,'low button contrast');
  await nav('Practice');
  await show('65 skills');
  assert(await p.locator('.catalogue .task').count()===65,'incomplete library');
  assert(!await p.locator('.warmup').count(),'fake weak topics');
  await shot("Library");
  await search.focus();
  await p.keyboard.type("OOPS");
  assert(await search.evaluate(e=>getComputedStyle(e).outlineWidth==='3px'),'missing search focus');
  await show('Method overriding');
  await p.keyboard.press('Tab');
  assert(await p.getByRole('combobox',{name:'Subject',exact:true}).evaluate(e=>e===document.activeElement),'filter keyboard order');
  await p.getByRole('combobox',{name:'Subject',exact:true}).selectOption('Python');
  await show('No matching skills');
  await click('Clear filters');
  assert(await search.evaluate(e=>e===document.activeElement),'lost filter focus');
  await p.getByRole('combobox',{name:'Subject',exact:true}).selectOption('DSA');
  assert(await p.locator('.catalogue .task').count()===8,'subject not applied');
  await click('Clear filters');
  await resize(375);
  await search.fill('CN');
  await checkWidth('phone search');
  await shot('Search-phone');
  await task('TCP byte streams').click();
  await button('Check answer').waitFor();
  assert(await button('Check answer').isDisabled(),'unselected answer');
  const disabled=await ink(button('Check answer'));
  await p.locator('.choice').first().click();
  await p.locator('.cta:enabled').filter({hasText:'Check answer'}).waitFor();
  await button('Check answer').hover();
  assert(await gradient(button('Check answer'))===primary,'round primary');
  assert(await ink(button('Check answer'))!==disabled,'no disabled cue');
  await click('Check answer');
  await show('Your choice');
  await p.locator('summary').click();
  assert(await p.locator('.alternatives p:visible').count()===2,'missing distractors');
  await checkWidth('feedback');
  await shot('Feedback-phone');
  await click('See results');await click('View review queue');
  await show('Practise early');
  await nav('Practice');
  await button('Practise 1 skill').waitFor();
  assert(await p.locator('.warmup').innerText().then(s=>s.includes('TCP byte streams')),'wrong weakness');
  await resize(1280);await shot('Last-minute');
  await click('Practise 1 skill');await show('AB and then CD');
  await click('Exit set');await nav("Notes");
  assert(await p.locator('.quickSheet article').count()===65,'notes coverage');
  await p.emulateMedia({media:'print'});
  assert(await p.locator('.warmup').isHidden(),'print controls');
  await p.emulateMedia({media:'screen'});
  await nav('Recall');await p.getByLabel('Recall skill').selectOption({label:'Python · Mutable objects and aliases'});
  await click('Reveal answer');await show('Calling append');
  for(const section of ['Recall','Code lab','Planner','Sprints','Practice','Review','Notes','Today']){
    await nav(section);
    await resize(320);await checkWidth(section+' narrow');
    await resize(1280);
    await p.evaluate(()=>document.documentElement.style.zoom='200%');
    await checkWidth(section+' zoom');
    await p.evaluate(()=>document.documentElement.style.zoom='');
    const cta=p.locator('.cta:visible').first();
    if(await cta.count())assert(await gradient(cta)===primary,section+' primary token');
  }
  await nav("Practice");await task('String equality').click();
  await p.locator('.editor').waitFor();
  await checkWidth('java editor');
  await shot('Code-sage');
  await click('Exit set');await nav("Planner");
  const names=new Set();
  for(let i=0;i<23;i++){
    if(i===7||i===14||i===21)await click('Next week');
    await p.locator('.week button').nth(i%7).click();
    for(const n of await p.locator('.planGrid .task strong').allInnerTexts())names.add(n);
  }
  assert(names.size===65,'planner coverage');
  await show('Days 22–23');
  assert(await button("Next week").isDisabled(),"forecast end");
  await resize(320);await checkWidth('week 4');await shot("Python-planner");
  await click("Previous week");await show('Days 15–21');await click('Previous week');await show('Days 8–14');await resize(1360);
  await p.goto(root+'sql/count-after-left-join/');
  assert(await gradient(p.locator('article .cta'))===primary,'guide action');
  await p.goto(root+'challenge/placement-01/');
  await button('Start challenge').waitFor();
  assert(await gradient(button('Start challenge'))===primary,'challenge action');
  assert(!errors.length,errors.join(','));
  return {network,contrast:ratios,skills:names.size,zoom:200,errors};
 }finally{await context.close()}
}
