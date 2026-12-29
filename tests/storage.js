async page=>{
 const root='http://127.0.0.1:4382/';
 const browser=page.context().browser();
 const ctx=await browser.newContext({viewport:{width:320,height:740}});
 const assert=(v,text)=>{if(!v)throw Error(text)};
  const clearDB=async p=>p.evaluate(()=>new Promise((resolve,reject)=>{
   const r=indexedDB.deleteDatabase('prepverse-study');r.onsuccess=()=>resolve(true);r.onerror=()=>reject(r.error);
 }));
 const readDB=async p=>p.evaluate(()=>new Promise((resolve,reject)=>{
  const r=indexedDB.open('prepverse-study');r.onsuccess=()=>{const db=r.result;const g=db.transaction('profiles').objectStore('profiles').get('guest');g.onsuccess=()=>{db.close();resolve(JSON.parse(g.result))};g.onerror=()=>reject(g.error)};
 }));
 const breakWrites=async p=>p.evaluate(()=>{IDBObjectStore.prototype.put=()=>{throw new DOMException("Quota exceeded","QuotaExceededError")}});

 const errors=[];
 const watch=p=>{
  p.setDefaultTimeout(4500);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 };
 const put=(p,raw)=>p.evaluate(data=>new Promise((resolve,reject)=>{
  const req=indexedDB.open('prepverse-study');
  req.onsuccess=()=>{const db=req.result;const tx=db.transaction('profiles','readwrite');
  tx.objectStore('profiles').put(data,'guest');tx.oncomplete=()=>{db.close();resolve(true)};tx.onabort=()=>reject(tx.error)};
 }),raw);
 const show=(p,t)=>p.getByText(t,{exact:false}).first().waitFor();
 const click=(p,t)=>p.getByRole("button",{name:t,exact:true}).click();
 try{
  await ctx.addInitScript(()=>Object.defineProperty(window,'BroadcastChannel',{value:undefined}));
  const a=await ctx.newPage(),b=await ctx.newPage();watch(a);watch(b);
  await a.goto(root+'challenge/placement-01/');
  await click(a,'90 sec');await click(a,'Start challenge');
  await a.locator('.choice').nth(1).click();
  await a.locator('.choice[aria-pressed=true]').waitFor();
  await click(a,'Check answer');
  await click(a,'Next question');
  await show(a,'Question 2 of 3');
  await click(a,'I’m stuck');await show(a,'Hint used');
  const saved=await readDB(a);
  await b.goto(root);
  await b.getByRole('link',{name:'Open saved set'}).click();
  await click(b,'Resume set');
  await show(b,'Hint used');
  assert(await b.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'320 overflow');
  assert((await readDB(b)).session.deadline===saved.session.deadline,'changed challenge deadline');
  await a.locator('.choice').first().click();
  await show(a,'Another tab changed progress');
  assert((await readDB(a)).session.choice===null,'missing version guard');
  await click(b,'Resume later');
  await show(b,'Discard set');
  await b.evaluate(()=>window.confirm=()=>false);
  await click(b,'Discard set');
  assert(!!(await readDB(b)).session,'cancel discard');
  saved.session.plan[1].revision=99;
  await put(a,JSON.stringify(saved));await a.goto(root);
  await show(a,'expired content');
  await a.evaluate(()=>window.confirm=()=>true);
  await click(a,'Discard set');
  await a.locator('.resumeCard').waitFor({state:'hidden'});
  const valid=await readDB(a);
  assert(!valid.session&&valid.state.attempts.length===1,'invalid set discarded history');
  await put(a,JSON.stringify({...valid,version:45}));
  await a.reload();
  await show(a,'Unknown study version');
  await click(a,'Start practice');await a.locator('.prompt').waitFor();
  assert((await readDB(a)).version===45,'future record overwritten');
  await put(a,"{");await a.reload();
  await show(a,'Unreadable study data');
  await clearDB(a);
  await a.evaluate(()=>new Promise((resolve,reject)=>{
   const r=indexedDB.open("prepverse-study",9);r.onsuccess=()=>{r.result.close();resolve(true)};r.onerror=()=>reject(r.error);
  }));
  await a.reload();await show(a,'A newer database exists');
  assert(errors.length===0,errors.join(','));
  return {challengeResume:true,staleWithoutBroadcast:true,expired:true,futureRecord:true,futureDB:true,malformed:true,errors};
 }finally{await ctx.close()}
}
