async page=>{
 const clearDB=async p=>p.evaluate(()=>new Promise((resolve,reject)=>{
   const r=indexedDB.deleteDatabase('prepverse-study');r.onsuccess=()=>resolve(true);r.onerror=()=>reject(r.error);
 }));
 const readDB=async p=>p.evaluate(()=>new Promise((resolve,reject)=>{
  const r=indexedDB.open('prepverse-study');r.onsuccess=()=>{const db=r.result;const g=db.transaction('profiles').objectStore('profiles').get('guest');g.onsuccess=()=>{db.close();resolve(JSON.parse(g.result))};g.onerror=()=>reject(g.error)};
 }));
 const breakWrites=async p=>p.evaluate(()=>{IDBObjectStore.prototype.put=()=>{throw new DOMException("Quota exceeded","QuotaExceededError")}});
 const errors=[];
 const root="http://127.0.0.1:4382/";
 page.setDefaultTimeout(4000);
 await page.goto(root);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width:640,height:460});
 const start=page.getByRole('button',{name:'Start practice',exact:true});
 await start.waitFor();
 await start.focus();
 await page.keyboard.press('Enter');
 await page.locator('.choice').first().waitFor();
 await page.locator('.shell h1:focus').waitFor();
 await page.keyboard.press('Tab');
 if(!await page.getByRole('button',{name:'Resume later'}).evaluate(e=>document.activeElement===e))errors.push('Expected resume control focus');
 await page.keyboard.press('Tab');
 if(!await page.locator('.choice').first().evaluate(e=>document.activeElement===e))errors.push('Expected option focus');
 await page.keyboard.press('Space');
 await page.getByText('Check answer').click();
 await page.getByRole('button',{name:'Exit set',exact:true}).click();
 await page.locator('nav button').filter({hasText:'Notes'}).click();
 await page.getByText('Print notes').waitFor();
 await page.emulateMedia({media:'print'});
 if(await page.locator('.rail').isVisible()||await page.locator('button:visible').count()||await page.locator('article:visible').count()!==65)errors.push('Print visibility');
 await page.emulateMedia({media:'screen'});
 await page.evaluate(()=>{window.confirm=()=>false});
 await page.getByText('Reset progress').click();
 if(!(await readDB(page)).state.attempts.length)errors.push('Reset cancelled but data removed');
 await page.evaluate(()=>{window.confirm=()=>true});
 await page.getByText('Reset progress').click();
 await page.getByRole('button',{name:'Start practice',exact:true}).waitFor();if((await readDB(page)).state.attempts.length)errors.push('Reset left data');
 await start.click();
 await page.locator('.choice').nth(1).click();
 await page.locator('.choice[aria-pressed=true]').waitFor();
 await breakWrites(page);
 await page.getByText('Check answer').click();
 await page.getByText('Storage is full.',{exact:false}).first().waitFor();
 if((await readDB(page)).state.attempts.length)errors.push('Write failure graded');
 await page.reload();await page.getByText('Resume set').waitFor();
 await clearDB(page);await page.reload();
 return errors.length?errors:'PASS'
}
