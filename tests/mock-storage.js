async page=>{
 const root="http://127.0.0.1:4382/";
 const ctx=await page.context().browser().newContext({viewport:{width:1024,height:880}});
 const errors=[];
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const show=(p,t)=>p.getByText(t,{exact:false}).first().waitFor();
 const button=(p,name)=>p.getByRole("button",{name,exact:true});
 const click=(p,name)=>button(p,name).click();
 const read=p=>p.evaluate(()=>new Promise((resolve,reject)=>{
  const req=indexedDB.open("prepverse-study");
  req.onsuccess=()=>{const db=req.result;const get=db.transaction("profiles").objectStore("profiles").get("guest");get.onsuccess=()=>{db.close();resolve(JSON.parse(get.result))};get.onerror=()=>reject(get.error)}
 }));
 const choose=async (p,i)=>{
  await p.getByRole("radio").nth(i).click();
  await p.locator(".exam[aria-busy=false] input:checked").waitFor();
 };
 const setClock=(p,n)=>p.evaluate(n=>{window.offset=n},n);
 try{
  await ctx.addInitScript(()=>{
    Object.defineProperty(window,"BroadcastChannel",{value:undefined});
    const time=Date.now;
    window.offset=Number(sessionStorage.getItem("offset")||0);
    Date.now=()=>time()+window.offset;
  });
  const a=await ctx.newPage(),b=await ctx.newPage();
  for(const p of [a,b]){
    p.setDefaultTimeout(6000);
    p.on("pageerror",e=>errors.push(e.message));p.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
  }
  await a.goto(root+"#mock");
  await a.getByLabel("Round timer").selectOption("timed");
  await a.getByLabel("Minutes").fill("1");
  await click(a,"Start mock");
  await choose(a,1);
  const check=await read(a);
  await setClock(a,-120000);
  await show(a,"Check your clock");
  await setClock(a,0);
  await show(a,"Question 1 of 5");
  await a.evaluate(()=>{
    const put=IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put=function(...args){IDBObjectStore.prototype.put=put;throw new DOMException("Quota","QuotaExceededError")};
  });
  await click(a,"Next");await show(a,"Storage is full");
  assert((await read(a)).token===check.token,"failed action mutated state");
  await click(a,"Next");await show(a,"Question 2 of 5");
  await click(a,"Skip");await show(a,"Question 3 of 5");
  await b.goto(root+"challenge/placement-01/");
  await show(b,"Finish your saved mock");
  assert(await button(b,"Start challenge").isDisabled(),"challenge not blocked");
  await b.getByRole("link",{name:"Open saved mock"}).click();
  await click(b,"Resume mock");await show(b,"Question 3 of 5");
  assert((await read(b)).mock.deadline===check.mock.deadline,"takeover changed time");
  await click(a,"Submit mock");await click(a,"Confirm submission");
  await show(a,"Another tab changed progress");
  assert((await read(b)).state.attempts.length===0,"stale grade committed");
  await click(a,"Refresh progress");await show(a,"Continue your mock");
  await Promise.all([setClock(a,90000),setClock(b,90000)]);
  await Promise.all([a,b].map(p=>p.locator(".reportBanner,.deviceWarning").first().waitFor()));
  const graded=await read(b);
  assert(graded.mock.submitted&&graded.state.attempts.length===1&&graded.state.pending.length===0&&graded.state.attempts[0].at===check.mock.deadline,"duplicate or incorrect grade");
  const win=await a.locator(".reportBanner").isVisible()?a:b;
  await show(win,"Time expired");
  assert((await win.locator("dd").allInnerTexts()).join(",")==="1,0,1,3","expiry counts");
  await win.screenshot({path:"DOCS/Mock-expiry.png",fullPage:true});
  await setClock(win,0);
  await click(win,"Back to Sprints");await click(win,"Build a mock");
  await win.getByLabel("Round timer").selectOption("timed");
  await win.getByLabel("Minutes").fill("1");
  await click(win,"Start mock");await choose(win,0);
  await win.evaluate(()=>sessionStorage.setItem("offset","65000"));
  await win.reload();await show(win,"Time expired");
  await win.reload();await show(win,"View last mock report");
  assert((await read(win)).state.attempts.length===2,"reloaded expiry repeated");
  assert(!errors.length,errors.join(","));
  return {backwardsClock:true,failedWriteRetry:true,takeover:true,simultaneousExpiry:true,reloadExpiry:true,errors};
 }finally{await ctx.close()}
}
