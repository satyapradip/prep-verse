async page=>{
 const results=[];
 for(const id of ['orbit','console','grove','sprint','agenda']){
  await page.setViewportSize({width:1360,height:860});
  const errors=[];
  const onError=e=>errors.push(String(e));
  page.on("pageerror",onError);
  await page.goto('http://127.0.0.1:4382/'+id+'/');
  await page.waitForTimeout(2300);
  await page.evaluate(()=>document.fonts.ready.then(()=>true));
  await page.screenshot({path:'output/playwright/'+id+'.png'});
  for(const width of [1024,768,390,320]){
   await page.setViewportSize({width,height:844});
   if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) errors.push('overflow '+width);
   if(width===390)await page.screenshot({path:'output/playwright/'+id+'-phone.png',fullPage:true})
  }
  page.setDefaultTimeout(2500);
  try{
   if(id==='grove'){
    await page.getByText('Reveal answer').click();
    await page.getByText('Show question').click();
    await page.getByLabel('Next card').click();
    await page.getByText('Open notes').click();
    await page.getByText('Try it').click();
   }
   if(id==='agenda'){await page.locator('select').selectOption('Amazon');await page.locator('.week button').first().click()}
   if(['agenda','orbit','sprint'].includes(id))await page.locator('main .cta').first().click();
   await page.locator('.choice:visible').first().click();
   await page.getByText('Get a hint').click();
   await page.getByText('Check answer').click();
   await page.getByRole('button',{name:'Next',exact:true}).click();
   if(id!=='console')await page.getByLabel('Close',{exact:true}).click()
  }catch(e){errors.push(String(e).slice(0,200))}
  results.push([id,errors]);page.off('pageerror',onError)
 }
 return results;
}
