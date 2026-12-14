const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {chromium}=require('playwright');
const server=require('../serve-local.cjs');
const root=path.resolve(__dirname,'..'),output=path.join(root,'qa');
const baseline=JSON.parse(fs.readFileSync(path.join(root,'source/baseline.json'),'utf8'));
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'source/previous.html'))).digest('hex'),baseline.original_sha256);
const quick=process.argv.includes('--quick');
(async()=>{
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  const base=`http://127.0.0.1:${server.address().port}`;
  let browser;
  const report=[];
  try{
    browser=await chromium.launch({headless:true});
    const sizes=quick?[['desktop',1440,900]]:[['desktop',1440,900],['laptop',1280,800],['mobile',390,844],['small',320,700],['landscape',844,390]];
    for(const [name,width,height] of sizes){
      const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
      const errors=[],requests=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
      page.on('request',r=>requests.push(r.url()));
      await page.goto(base);
      try{await page.waitForFunction(()=>window.contactField?.getState().ready&&contactField.getState().frames>0,{},{timeout:60000});}
      catch(e){throw new Error(`Initialization failed: ${JSON.stringify(errors)}; ${await page.locator('.subtitle').textContent()}`);}
      await page.locator('#pause').click();
      await page.waitForTimeout(500);
      const glyphs=await page.evaluate(()=>contactField.inspectGlyphs());
      assert.ok(glyphs.occupied>300,'A visible scene must actually reach the glyph buffer');
      assert.ok(glyphs.distinct>12,'Shaded geometry must use a varied glyph vocabulary');
      assert.ok(glyphs.cols*glyphs.rows<15500,'GPU search budget is bounded');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollHeight),height);
      await page.screenshot({path:path.join(output,`ascii-${name}.png`)});
      const frozen=await page.evaluate(()=>contactField.getState().frames);
      await page.waitForTimeout(250);
      assert.equal(await page.evaluate(()=>contactField.getState().frames),frozen,'Paused rendering must stop');
      assert.ok(!requests.some(url=>!url.startsWith(base)&&!url.startsWith('data:')),'No external requests');
      assert.ok(!requests.some(url=>/deep-sea-ruins|\.png|\.jpg/i.test(url)),'ASCII scene must not rely on a raster reference');
      if(name==='desktop'&&!quick){
        await page.mouse.move(700,450);await page.mouse.down();await page.mouse.move(880,490,{steps:5});await page.mouse.up();
        await page.waitForTimeout(1500);
        assert.ok((await page.evaluate(()=>contactField.getState().orbit.x))>.4,'Dragging moves the camera');
        assert.equal(await page.evaluate(()=>contactField.getState().dragging),false);
        await page.screenshot({path:path.join(output,'ascii-orbit.png')});
        await page.locator('#fieldCanvas').focus();await page.keyboard.press('Home');await page.waitForTimeout(300);
        assert.equal(await page.evaluate(()=>contactField.getState().orbit.x),0);
        await page.keyboard.press('ArrowRight');await page.waitForTimeout(1000);
        assert.ok((await page.evaluate(()=>contactField.getState().orbit.x))>.1,'Keyboard camera control');
        await page.keyboard.press('Enter');await page.waitForTimeout(300);
        assert.ok((await page.evaluate(()=>contactField.getState().scan))>=0);
        await page.keyboard.press('Escape');await page.waitForTimeout(250);
        await page.locator('#compare').click();await page.frameLocator('#original').locator('#fieldCanvas').waitFor();
        assert.equal(await page.evaluate(()=>contactField.getState().comparing),true);
        await page.locator('#compare').click();
        assert.equal(await page.locator('#original').getAttribute('src'),null);
        assert.equal(await page.locator('#pause').textContent(),'继续');
      }
      assert.deepEqual(errors,[]);
      report.push({name,viewport:{width,height},...glyphs,checks:'passed'});
      console.log(name,JSON.stringify(glyphs));await page.close();
    }
    if(!quick){
      const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
      await page.goto(base);await page.waitForFunction(()=>window.contactField?.getState().frames>0);
      const frozen=await page.evaluate(()=>contactField.getState().frames);
      await page.waitForTimeout(400);assert.equal(await page.evaluate(()=>contactField.getState().frames),frozen);
      assert.equal(await page.locator('#pause').isDisabled(),true);
      await page.locator('#fieldCanvas').focus();await page.keyboard.press('ArrowRight');await page.waitForTimeout(300);
      assert.ok((await page.evaluate(()=>contactField.getState().orbit.x))>.1);
      await page.screenshot({path:path.join(output,'ascii-reduced-motion.png')});
      report.push({name:'reduced-motion',checks:'passed'});await page.close();
    }
    fs.writeFileSync(path.join(output,quick?'ascii-preview-report.json':'ascii-browser-report.json'),JSON.stringify(report,null,2)+'\n');
  }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1;});
