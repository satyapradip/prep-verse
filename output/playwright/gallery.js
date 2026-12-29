async page=>{
 const errors=[];
 page.on("pageerror",e=>errors.push(String(e)));
 page.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
 await page.goto('http://127.0.0.1:4382/designs/');
 for(const w of [1180,375]){
  await page.setViewportSize({width:w,height:850});
  for(const size of ["Desktop","Phone"]){
   await page.getByRole("button",{name:size}).click();
   await page.waitForTimeout(350);
   const ready=await page.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode()));return document.images.length===5 && document.documentElement.scrollWidth===innerWidth});
   if(!ready)errors.push(size+w);
   if(w===1180)await page.screenshot({path:'DOCS/'+size+'.png',fullPage:true})
  }
 }
 await page.locator('.galleryGrid a').nth(2).click();
 await page.getByText('Reveal answer').click();
 await page.getByLabel('All designs').click();
 await page.waitForURL('http://127.0.0.1:4382/designs/');
 return errors;
}
