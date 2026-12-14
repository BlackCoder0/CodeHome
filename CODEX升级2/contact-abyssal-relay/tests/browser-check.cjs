const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const output=path.resolve(__dirname,'../qa');
fs.mkdirSync(output,{recursive:true});
const BASE='http://127.0.0.1:4177/';

(async()=>{
  const browser=await chromium.launch({headless:true});
  const report=[];
  try{
    for(const [name,viewport] of [
      ['desktop',{width:1440,height:1000}],['laptop',{width:1280,height:800}],
      ['mobile',{width:390,height:844}],['small',{width:320,height:700}],
      ['tablet',{width:768,height:1024}],['landscape',{width:844,height:390}],
    ]){
      const context=await browser.newContext({viewport,deviceScaleFactor:1,hasTouch:viewport.width<700});
      await context.addInitScript(()=>{
        Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.testCopied=text;}}});
      });
      const page=await context.newPage(),errors=[],posts=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
      page.on('request',request=>{if(request.method()==='POST')posts.push(request.url());});
      await page.goto(BASE);
      await page.waitForFunction(()=>document.documentElement.dataset.ready==='true');
      await page.waitForTimeout(350);
      assert.equal(await page.locator('canvas').count(),1);
      const bounds=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:innerWidth,
        touchAction:getComputedStyle(document.getElementById('ruins')).touchAction,stats:ruinsLab.getStats()}));
      assert.ok(bounds.scroll<=bounds.width+1,'页面不得横向溢出');
      assert.ok(bounds.stats.visiblePoints>1500);
      assert.equal(bounds.touchAction,'pan-y');
      await page.screenshot({path:path.join(output,name+'.png'),fullPage:true});
      if(name==='desktop'){
        await page.locator('#scan').click();
        await page.waitForTimeout(650);
        assert.equal(await page.locator('#signal-state').textContent(),'已收到你的声呐');
        await page.screenshot({path:path.join(output,'desktop-scan.png')});
        await page.locator('#motion').click();await page.waitForTimeout(180);
        const frozen=await page.evaluate(()=>ruinsLab.getStats().frames);
        await page.waitForTimeout(220);
        assert.equal(await page.evaluate(()=>ruinsLab.getStats().frames),frozen);
        await page.locator('#motion').click();
        await page.locator('#open-friends').click();
        assert.equal(await page.locator('#friend-wall').evaluate(el=>el.open),true);
        assert.equal(await page.locator('.friend-tile').count(),5);
        await page.screenshot({path:path.join(output,'friend-wall.png')});
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('#friend-wall').evaluate(el=>el.open),false);
        assert.equal(await page.evaluate(()=>document.activeElement.id),'open-friends');
        await page.locator('#copy-email').click();
        assert.equal(await page.evaluate(()=>testCopied),'2943984952@qq.com');
        await page.locator('#echo-name').fill('途经者');
        const text='<img src=x onerror=alert(1)> 海底回声测试。';
        await page.locator('#echo-message').fill(text);
        await page.locator('#echo-form button[type="submit"]').click();
        assert.equal(await page.locator('.echo-entry').count(),1);
        assert.equal(await page.locator('.echo-entry p').textContent(),text);
        assert.equal(await page.locator('.echo-entry img').count(),0);
        assert.match(await page.locator('#form-status').textContent(),/当前设备/);
        await page.screenshot({path:path.join(output,'local-echo.png'),fullPage:true});
        await page.reload();await page.waitForFunction(()=>document.documentElement.dataset.ready==='true');
        assert.equal(await page.locator('.echo-entry').count(),1);
        assert.equal(await page.locator('.echo-entry p').textContent(),text);
        await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(250);
      }
      if(name==='mobile'){
        await page.evaluate(()=>document.getElementById('echo').scrollIntoView({behavior:'instant'}));
        await page.waitForTimeout(350);
        const canvasBounds=await page.locator('#ruins').boundingBox();
        assert.ok(canvasBounds.y+canvasBounds.height<0,'先确认遗迹确实已完全离开视口');
        assert.equal(await page.evaluate(()=>ruinsLab.getStats().rendering),false,'离开遗迹区域应暂停 Canvas');
      }
      assert.deepEqual(errors,[]);assert.deepEqual(posts,[],'原型不得向正式留言服务提交数据');
      report.push({name,bounds});await context.close();
    }
    const reduced=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    await reduced.goto(BASE);await reduced.waitForFunction(()=>document.documentElement.dataset.ready==='true');
    await reduced.waitForTimeout(200);const before=await reduced.evaluate(()=>ruinsLab.getStats());
    await reduced.waitForTimeout(300);const after=await reduced.evaluate(()=>ruinsLab.getStats());
    assert.equal(after.frames,before.frames);assert.equal(after.rendering,false);
    assert.equal(await reduced.locator('#motion').isDisabled(),true);
    await reduced.locator('#scan').click();
    await reduced.screenshot({path:path.join(output,'reduced-motion.png'),fullPage:true});
    report.push({name:'reduced-motion',stats:after});
    const live=await browser.newPage({viewport:{width:1440,height:1000}});
    await live.goto(BASE);await live.waitForFunction(()=>document.documentElement.dataset.ready==='true');
    await live.waitForTimeout(300);const a=await live.evaluate(()=>ruinsLab.getStats());
    await live.waitForTimeout(2500);const b=await live.evaluate(()=>ruinsLab.getStats());
    report.push({name:'live-playback',stats:b,intervalFps:(b.frames-a.frames)*1000/(b.elapsed-a.elapsed)});
    fs.writeFileSync(path.join(output,'browser-report.json'),JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify(report,null,2));
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
