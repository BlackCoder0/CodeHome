const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const server=require('../serve-local.cjs'),root=path.resolve(__dirname,'..');
const quick=process.argv.includes('--quick');
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const url=`http://127.0.0.1:${server.address().port}`;
 const browser=await chromium.launch({headless:true});const results=[];
 try{
  for(const [name,width,height] of (quick?[['desktop',1440,1000]]:[['desktop',1440,1000],['mobile',390,844],['small',320,740]])){
   const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,permissions:['clipboard-read','clipboard-write']});const page=await context.newPage();const errors=[],requests=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('request',r=>requests.push(r.url()));
   await page.goto(url);await page.waitForFunction(()=>window.aboutLab?.getState().ruins,{},{timeout:60000});
   await page.screenshot({path:path.join(root,`qa/${name}-hero.png`)});
   await page.locator('#archive').scrollIntoViewIfNeeded();
   try{await page.waitForFunction(()=>aboutLab.getState().lamp?.ready,{},{timeout:40000});}catch(e){await page.screenshot({path:path.join(root,`qa/${name}-lamp-failure.png`)});throw Error(`Lamp failed: ${JSON.stringify(errors)}; status=${await page.locator('#lamp-status').textContent()}`);}
   await page.waitForTimeout(700);await page.screenshot({path:path.join(root,`qa/${name}-archive.png`)});
   await page.screenshot({path:path.join(root,`qa/${name}-full.png`),fullPage:true});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,'No horizontal overflow');
   assert.equal(await page.locator('#outfit-tabs button').count(),8);
   if(!quick){
    await page.locator('#outfit-tabs button').nth(3).click();assert.equal(await page.locator('#outfit-title').textContent(),'黑客服');await page.waitForFunction(()=>document.querySelector('#folio-image').complete);await page.waitForTimeout(400);
    await page.locator('#folio-next').click();assert.equal(await page.locator('#outfit-title').textContent(),'赛车服');
    await page.locator('#lamp-toggle').click();assert.equal(await page.evaluate(()=>aboutLab.getState().lamp.enabled),false);
    await page.locator('#lamp-toggle').click();
    await page.locator('#lamp-canvas').scrollIntoViewIfNeeded();await page.locator('#lamp-canvas').focus();const before=await page.evaluate(()=>aboutLab.getState().lamp.head[0]);await page.keyboard.press('ArrowLeft');await page.waitForTimeout(700);assert.ok((await page.evaluate(()=>aboutLab.getState().lamp.head[0]))<before-.1);
    if(name==='desktop'){const p=await page.evaluate(()=>aboutLab.getState().lamp.screenHead);await page.mouse.move(p.x,p.y);await page.mouse.down();await page.mouse.move(p.x-90,p.y+30,{steps:8});await page.waitForTimeout(300);assert.equal(await page.evaluate(()=>aboutLab.getState().lamp.dragging),true);await page.mouse.up();assert.equal(await page.evaluate(()=>aboutLab.getState().lamp.dragging),false);}
    await page.locator('#lamp-reset').click();
    await page.locator('#original-image').click();assert.equal(await page.locator('#art-dialog').evaluate(d=>d.open),true);await page.keyboard.press('Escape');assert.equal(await page.locator('#art-dialog').evaluate(d=>d.open),false);
    await page.locator('#signals').scrollIntoViewIfNeeded();await page.waitForTimeout(500);await page.screenshot({path:path.join(root,`qa/${name}-signals.png`)});
    await page.locator('#copy-email').click();assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'2943984952@qq.com');
    assert.equal(await page.locator('.planet').count(),7);await page.locator('.planet[aria-label^="友链"]').click();assert.equal(await page.locator('#friends-dialog').evaluate(d=>d.open),true);assert.equal(await page.locator('.friend-list a').count(),5);await page.keyboard.press('Escape');
    await page.locator('#orbit-toggle').click();await page.waitForTimeout(150);const frame=await page.evaluate(()=>aboutLab.getState().orbitFrames);await page.waitForTimeout(250);assert.equal(await page.evaluate(()=>aboutLab.getState().orbitFrames),frame);
    const lampFrames=await page.evaluate(()=>aboutLab.getState().lamp.frames);await page.waitForTimeout(200);assert.equal(await page.evaluate(()=>aboutLab.getState().lamp.frames),lampFrames,'Lamp stops while offscreen');
    const response=await context.request.get(url+'/journey/boat/');assert.equal(response.status(),200);assert.equal((await context.request.get(url+'/journey/ruins/')).status(),200);
   }
   assert.deepEqual(errors,[]);assert.ok(requests.every(u=>u.startsWith(url)||u.startsWith('data:')),'Runtime loads local resources only');results.push({name,width,height,state:await page.evaluate(()=>aboutLab.getState()),checks:'passed'});console.log(name,'passed');await context.close();
  }
  if(!quick){const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});await page.goto(url);await page.locator('#archive').scrollIntoViewIfNeeded();await page.waitForFunction(()=>window.aboutLab?.getState().lamp?.ready,{},{timeout:60000});await page.waitForTimeout(700);const n=await page.evaluate(()=>aboutLab.getState().lamp.frames);await page.waitForTimeout(250);assert.equal(await page.evaluate(()=>aboutLab.getState().lamp.frames),n);await page.locator('#signals').scrollIntoViewIfNeeded();assert.equal(await page.locator('#orbit-toggle').isDisabled(),true);await page.close();results.push({name:'reduced-motion',checks:'passed'});}
  const baseline=JSON.parse(fs.readFileSync(path.join(root,'qa/source-hashes.json'),'utf8'));for(const [file,hash]of Object.entries(baseline))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.resolve(root,'../..',file))).digest('hex'),hash,file+' unchanged');
  fs.writeFileSync(path.join(root,quick?'qa/preview-report.json':'qa/browser-report.json'),JSON.stringify(results,null,2)+'\n');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
