async page=>{
 const root='http://127.0.0.1:4382/';
 const challenge=root+'challenge/placement-01/';
 const guide=root+'sql/count-after-left-join/';
 const clearDB=async p=>p.evaluate(()=>new Promise((resolve,reject)=>{
   const r=indexedDB.deleteDatabase('prepverse-study');r.onsuccess=()=>resolve(true);r.onerror=()=>reject(r.error);
 }));
 const readDB=async p=>p.evaluate(()=>new Promise((resolve,reject)=>{
  const r=indexedDB.open('prepverse-study');r.onsuccess=()=>{const db=r.result;const g=db.transaction('profiles').objectStore('profiles').get('guest');g.onsuccess=()=>{db.close();resolve(JSON.parse(g.result))};g.onerror=()=>reject(g.error)};
 }));
 const breakWrites=async p=>p.evaluate(()=>{IDBObjectStore.prototype.put=()=>{throw new DOMException("Quota exceeded","QuotaExceededError")}});

 const errors=[];
 const resources={};
 const measure=async (p,name)=>{
  await p.waitForLoadState('networkidle');
  resources[name]=await p.evaluate(()=>{
   const files=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')];
   const size=arr=>arr.reduce((n,e)=>n+e.decodedBodySize,0);
   return {requests:files.length,bytes:size(files),scriptBytes:size(files.filter(e=>e.name.split('?')[0].endsWith('.js')))};
  });
 };
 const assert=(ok,why)=>{if(!ok)throw Error(why)};
 const observe=p=>{
  p.setDefaultTimeout(4500);
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('response',r=>{if(r.status()>=400||!r.url().startsWith(root))errors.push(r.url())});
 };
 const click=(p,name)=>p.getByRole('button',{name,exact:true}).click();
 const snap=async (p,name,width)=>{
  await p.setViewportSize({width,height:860});
  await p.evaluate(()=>document.fonts.ready.then(()=>true));
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow '+name);
  await p.screenshot({path:'DOCS/'+name+'.png',fullPage:true});
 };
 const round=async p=>{
  const prompts=[];
  await click(p,'Start challenge');
  for(let n=0;n<3;n++){
   await p.getByText('Question '+(n+1)+' of 3',{exact:false}).waitFor();
   prompts.push(await p.locator('.prompt h2').innerText());
   await p.locator('.choice').nth([1,2,0][n]).click();
   await click(p,'Check answer');
   await click(p,n===2?'See results':'Next question');
  }
  await p.locator('.markers span').nth(2).waitFor();
  assert(new Set(prompts).size===3,'duplicate prompts');
  return prompts;
 };
 observe(page);
 await page.goto(root);
 await page.getByRole('button',{name:'Offline & backup'}).waitFor();await clearDB(page);
 await page.evaluate(()=>{localStorage.removeItem('prepverse.study.v2');localStorage.setItem('prepverse.study.v1',JSON.stringify({track:'Amazon',attempts:[{id:'private',topic:'js',variant:0,at:1000,correct:false,helped:true,late:false}]}))});
 await page.reload();
 await page.getByText('Time for a retry').waitFor();
 await click(page,'Sprints');
 await page.getByRole('link',{name:/Placement challenge/}).click();
 await page.waitForURL(challenge);
 await snap(page,'Challenge',1280);
 await snap(page,'Challenge-phone',375);
 await page.setViewportSize({width:320,height:740});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'320 challenge');
 await click(page,'60 sec');
 await page.evaluate(()=>{
   Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copied=text}}});
 });
 const prompts=await round(page);
 await snap(page,'Challenge-result',390);
 await click(page,'Copy preview link');
 const copied=await page.evaluate(()=>window.copied);
 assert(copied===challenge,'URL contains extra data');
 await page.locator('input[type=checkbox]').check();
 await click(page,'Copy preview link');
 assert(await page.evaluate(()=>window.copied.startsWith('I solved 2/3')&&!/private|Amazon|SQL/.test(window.copied)),'score opt in');
 await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw new Error('permission denied')}});
 await click(page,'Copy preview link');await page.locator('textarea').waitFor();
 await page.locator('input[type=checkbox]').uncheck();
 assert(await page.locator('textarea').count()===0,'old score persisted');
 await click(page,'Copy preview link');
 assert(await page.locator('textarea').inputValue()===challenge,'bad fallback');
 const browser=page.context().browser();
 const recipient=await browser.newContext({reducedMotion:'reduce'});
 try{
  const fresh=await recipient.newPage();observe(fresh);
  await fresh.goto(copied);
  await measure(fresh,'challenge');
  assert(await fresh.evaluate(()=>localStorage.length===0),'recipient has private data');
  const second=await round(fresh);
  assert(JSON.stringify(prompts)===JSON.stringify(second),'shared round changed');
  const data=(await readDB(fresh)).state;
  assert(data.track==='General'&&data.attempts.length===3&&data.pending.length===1,'incorrect recipient isolation');
  await fresh.getByRole('link',{name:'View review queue'}).click();
  await fresh.getByText('Practise early').waitFor();
  await snap(fresh,'Challenge-review',1180);
  await fresh.setViewportSize({width:640,height:480});
  await fresh.evaluate(()=>document.documentElement.style.zoom='200%');
  assert(await fresh.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'review at 200%');
  await fresh.goto(guide);
  await snap(fresh,'SQL-guide',1240);await snap(fresh,'SQL-phone',360);
  await fresh.locator('select').selectOption('3');
  await fresh.getByText('Both counts return 3.',{exact:false}).waitFor();
  await fresh.emulateMedia({media:'print'});
  assert(await fresh.locator('.exampleTools').isHidden()&&await fresh.locator('table:visible').count()===2,'print');
 }finally{await recipient.close()}
 const nojs=await browser.newContext({javaScriptEnabled:false});
 try{
  const p=await nojs.newPage();observe(p);await p.goto(guide);
  assert(await p.locator('.exampleTools').isHidden(),'JS disabled controls');
  assert(await p.locator('table').count()===2&&await p.getByText('Pine contributes one row',{exact:false}).isVisible(),'guide missing without JS');
  assert((await p.locator('article a').getAttribute('href'))==='/challenge/placement-01/','practice link');
 }finally{await nojs.close()}
 const blocked=await browser.newContext();
 try{
  await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('denied','SecurityError')}}));
  const p=await blocked.newPage();observe(p);await p.goto(challenge);
  await p.getByRole('alert').filter({hasText:'Temporary session'}).waitFor();
  await round(p);
  await p.getByText('This result is temporary.',{exact:false}).waitFor();
  await p.getByRole('link',{name:'Open my practice'}).click();
  await p.getByRole('alert').filter({hasText:'Temporary session'}).waitFor();
 }finally{await blocked.close()}
 // This HTTPS origin is virtual. Fulfil every resource from the loopback server.
 const sandbox=await browser.newContext({serviceWorkers:'block'});
 try {
  const virtual='https://campus.example';
  await sandbox.route('**/*',async route=>{
   const url=new URL(route.request().url());
   if(url.origin!==virtual){errors.push('Unexpected request '+url);return route.abort()}
   const response=await sandbox.request.get(root+url.pathname.slice(1)+url.search,{maxRedirects:0});
   await route.fulfill({response});
  });
  await sandbox.addInitScript(()=>{
   Object.defineProperty(navigator,'share',{value:async data=>{
    window.attempted=data;
    throw new DOMException('Cancelled','AbortError');
   }});
  });
  const p=await sandbox.newPage();
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.goto(virtual+'/challenge/placement-01/?private=ignore#test');
  await round(p);
  assert(await p.evaluate(()=>!window.attempted),'automatic share');
  await click(p,'Share');await p.getByText('Sharing cancelled.').waitFor();
  assert(JSON.stringify(await p.evaluate(()=>window.attempted))===JSON.stringify({url:virtual+'/challenge/placement-01/'}),'native share leaked data');
  assert(await p.locator('textarea').count()===0,'cancel must not open a manual fallback');
 }finally{await sandbox.close()}
 const cold=await browser.newContext();
 try{
  const p=await cold.newPage();observe(p);await p.goto(guide);
  await measure(p,'guide');
 }finally{await cold.close()}
 await page.goto(root);
 await page.getByText('Time for a retry').waitFor();
 await breakWrites(page);
 await click(page,'Start fresh check');
 await page.getByText('Storage is full.',{exact:false}).first().waitFor();
 assert(!(await readDB(page)).session,'failed write left reservation');
 assert(await page.locator('.prompt h2').count()===0,'failed save revealed a fresh check');
 await page.reload();
 await click(page,'Start fresh check');
 await page.locator('.prompt').getByText('Fresh check',{exact:false}).waitFor();
 const q1=await page.locator('.prompt h2').innerText();
 await page.reload();await click(page,'Resume set');
 assert(await page.locator('.prompt h2').innerText()===q1,'resume lost fresh check');
 await click(page,'Exit set');await click(page,'Start fresh check');
 const q2=await page.locator('.prompt h2').innerText();
 assert(q2!==q1,'abandoned item reused');
 await click(page,'Exit set');await click(page,'Start fresh check');
 const q3=await page.locator('.prompt h2').innerText();
 assert(q3!==q2&&q3!==q1,'third reserve reused');
 await click(page,'Exit set');
 await page.locator('nav button').filter({hasText:'Review'}).click();
 await page.getByText('No fresh checks left',{exact:false}).waitFor();
 await click(page,'Practise another');
 await page.locator('.prompt h2').waitFor();
 assert((await readDB(page)).session.opening.kind==='practice','unseen practice after exhausted reserve');
 await page.evaluate(()=>{localStorage.removeItem('prepverse.study.v2');localStorage.removeItem('prepverse.study.v1')});
 await clearDB(page);await page.goto(root);
 assert(!errors.length,errors.join(', '));
 return {browser:browser.version(),resources,prompts,guideWithoutJS:true,cancellation:true,consoleErrors:errors};
}
