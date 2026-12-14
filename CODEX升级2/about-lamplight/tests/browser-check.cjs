const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const server=require('../serve-local.cjs'),root=path.resolve(__dirname,'..'),quick=process.argv.includes('--quick');
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${server.address().port}`;
 const browser=await chromium.launch({headless:true});const report=[];
 try{for(const [name,width,height]of(quick?[['desktop',1440,900],['mobile',390,844]]:[['desktop',1440,900],['laptop',1280,800],['mobile',390,844],['small',320,740],['landscape',844,390]])){
  const context=await browser.newContext({viewport:{width,height},permissions:['clipboard-read','clipboard-write']});const page=await context.newPage(),errors=[],requests=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('request',r=>requests.push(r.url()));
  await page.goto(url);try{await page.waitForFunction(()=>window.aboutExperiment?.getState().scene?.ready,{},{timeout:30000});}catch(e){await page.screenshot({path:path.join(root,`qa/${name}-failure.png`)});throw Error(`Scene failed: ${JSON.stringify(errors)} / ${await page.locator('#scene-status').textContent()}`);}
  await page.locator('#orbit-toggle').click();await page.waitForTimeout(500);await page.mouse.move(2,2);
  await page.screenshot({path:path.join(root,`qa/${name}-on.png`),fullPage:true});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,'No horizontal overflow');assert.equal(await page.locator('.contact').count(),7);assert.equal(await page.evaluate(()=>aboutExperiment.getState().scene.painted),3);
  await page.locator('#light-switch').click();await page.waitForFunction(()=>aboutExperiment.getState().scene.light===0);assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--night').trim()),'1');
  await page.screenshot({path:path.join(root,`qa/${name}-off.png`),fullPage:true});
  await page.locator('#light-switch').click();await page.waitForFunction(()=>aboutExperiment.getState().scene.light===1);
  if(!quick){
   await page.locator('#next').click();await page.waitForFunction(()=>!aboutExperiment.getState().loading&&aboutExperiment.getState().selected===1);assert.equal(await page.locator('#outfit-name').textContent(),'旗袍');
   await page.locator('#card-dots button').nth(3).click();await page.waitForFunction(()=>!aboutExperiment.getState().loading);assert.equal(await page.locator('#outfit-name').textContent(),'黑客服');
   await page.locator('#prev').click();await page.waitForFunction(()=>!aboutExperiment.getState().loading);assert.equal(await page.locator('#outfit-name').textContent(),'泳装');
   await page.locator('#art-open').click();assert.equal(await page.locator('#art-dialog').evaluate(e=>e.open),true);await page.locator('#full-art').evaluate(e=>e.decode());await page.keyboard.press('Escape');assert.equal(await page.locator('#art-dialog').evaluate(e=>e.open),false);assert.equal(await page.evaluate(()=>document.activeElement.id),'art-open');
   await page.locator('#story-open').click();assert.equal(await page.locator('#story-dialog').evaluate(e=>e.open),true);assert.ok((await page.locator('#story-text').textContent()).length>100);await page.keyboard.press('Escape');
   await page.locator('.contact[aria-label="复制邮箱地址"]').click();assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'2943984952@qq.com');
   await page.locator('.contact[aria-label="友链"]').click();assert.equal(await page.locator('#friends-dialog').evaluate(e=>e.open),true);assert.equal(await page.locator('.friends a').count(),5);await page.keyboard.press('Escape');
   await page.locator('#lamp-handle').focus();await page.keyboard.press('ArrowRight');await page.waitForTimeout(800);assert.ok((await page.evaluate(()=>aboutExperiment.getState().scene.drag[0]))>10);
   await page.keyboard.press('Home');await page.waitForTimeout(800);
   if(name==='desktop'){const box=await page.locator('#lamp-handle').boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2-60,box.y+box.height/2+15,{steps:6});await page.waitForTimeout(400);assert.equal(await page.evaluate(()=>aboutExperiment.getState().scene.dragging),true);await page.mouse.up();assert.equal(await page.evaluate(()=>aboutExperiment.getState().scene.dragging),false);assert.ok((await page.evaluate(()=>aboutExperiment.getState().scene.drag[0]))< -30);}
   await page.locator('#lamp-reset').click();await page.waitForFunction(()=>!aboutExperiment.getState().scene.running,{},{timeout:10000});const frames=await page.evaluate(()=>aboutExperiment.getState().scene.frames);await page.waitForTimeout(300);assert.equal(await page.evaluate(()=>aboutExperiment.getState().scene.frames),frames,'Static light rendering stops');
   const frozen=await page.evaluate(()=>aboutExperiment.getState().orbitFrames);await page.waitForTimeout(250);assert.equal(await page.evaluate(()=>aboutExperiment.getState().orbitFrames),frozen,'Paused orbit stops');
   await page.locator('#card-dots button').first().click();await page.waitForFunction(()=>!aboutExperiment.getState().loading);await page.waitForTimeout(600);
  }
  assert.deepEqual(errors,[]);assert.ok(requests.every(x=>x.startsWith(url)||x.startsWith('data:')),'Only local runtime resources');assert.ok(!requests.some(x=>/ruins|boat|ascii|pixelcore/i.test(x)),'No unrelated scenes loaded');report.push({name,width,height,checks:'passed',state:await page.evaluate(()=>aboutExperiment.getState())});console.log(name,'passed');await context.close();
 }
 if(!quick){const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});await page.goto(url);await page.waitForFunction(()=>window.aboutExperiment?.getState().scene?.ready,{},{timeout:30000});await page.waitForTimeout(500);assert.equal(await page.locator('#orbit-toggle').isDisabled(),true);const frames=await page.evaluate(()=>aboutExperiment.getState().scene.frames);await page.waitForTimeout(300);assert.equal(await page.evaluate(()=>aboutExperiment.getState().scene.frames),frames);await page.locator('#light-switch').click();await page.waitForFunction(()=>aboutExperiment.getState().scene.light===0);await page.close();report.push({name:'reduced-motion',checks:'passed'});}
 const baseline=JSON.parse(fs.readFileSync(path.join(root,'qa/source-hashes.json'),'utf8'));for(const [file,hash]of Object.entries(baseline)){assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.resolve(root,'../..',file))).digest('hex').toUpperCase(),hash,file+' unchanged');}
 fs.writeFileSync(path.join(root,quick?'qa/preview-report.json':'qa/browser-report.json'),JSON.stringify(report,null,2)+'\n');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
