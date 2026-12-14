// Run separately with Playwright available: node tests/browser-check.cjs
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const out=path.resolve(__dirname,'../source/qa');
fs.mkdirSync(out,{recursive:true});

(async()=>{
  const browser=await chromium.launch({headless:true});
  const report=[];
  try {
    for(const [name,viewport,query] of [
      ['desktop',{width:1280,height:720},'?renderer=webgl'],
      ['mobile',{width:390,height:844},'?renderer=webgl'],
      ['landscape',{width:844,height:390},'?renderer=webgl'],
      ['wide',{width:1920,height:800},'?renderer=webgl'],
      ['fallback',{width:1280,height:720},'?renderer=2d'],
      ['auto',{width:1280,height:720},''],
    ]) {
      const page=await browser.newPage({viewport,deviceScaleFactor:1});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
      await page.goto('http://127.0.0.1:4175/'+query);
      await page.waitForFunction(()=>!document.getElementById('boat-picker').disabled);
      await page.evaluate(()=>{
        boatWake.play();
        window.checkTimeline=gsap.globalTimeline.getChildren(false,false,true)[0];
        checkTimeline.pause().time(2.8);
      });
      assert.equal(await page.locator('#intro').isVisible(),true);
      await page.screenshot({path:path.join(out,name+'-sailing.png')});
      const sizes=[];
      for(const type of ['rowboat','speedboat','sailboat','fishing','tug']) {
        await page.locator('label').filter({has:page.locator('input[value="'+type+'"]')}).click();
        const size=await page.locator('#boat').evaluate(img=>({type:img.src.split('/').pop(),height:parseFloat(img.style.height),width:parseFloat(img.style.width),x:img.getBoundingClientRect().x}));
        sizes.push(size);
        if(name==='desktop')await page.screenshot({path:path.join(out,'boat-'+type+'.png')});
      }
      for(let i=1;i<sizes.length;i++)assert.ok(sizes[i].height>sizes[i-1].height);
      assert.ok(Math.abs(sizes[4].height/sizes[0].height-14/3.6)<1e-4);
      await page.locator('label').filter({has:page.locator('input[value="sailboat"]')}).click();
      const coverage=[];
      for(const t of [.41,2.8,5.2,5.55,5.9,6.3,6.65,6.98]) {
        coverage.push(await page.evaluate(t=>{
          checkTimeline.time(t);
          const c=document.getElementById('ocean'),gl=c.getContext('webgl');
          let data;
          if(gl){data=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,data);}
          else data=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
          let opaque=0,white=0,clear=0;
          for(let i=0;i<data.length;i+=4){if(data[i+3]>230)opaque++;if(data[i+3]<5)clear++;if(data[i]>200&&data[i+1]>220&&data[i+2]>220&&data[i+3]>200)white++;}
          const count=c.width*c.height;
          return {time:t,renderer:gl?'webgl':'2d',opaque:opaque/count,clear:clear/count,white: white/count,error:gl?gl.getError():0};
        },t));
        if(t>=5.2&&name!=='wide')await page.screenshot({path:path.join(out,name+'-open-'+t+'.png')});
      }
      {
        assert.ok(coverage[0].opaque>.99,'初始海面应完全遮挡');
        assert.ok(coverage[1].white>.0004,'航迹边应有清晰白色泡沫');
        for(let i=3;i<coverage.length;i++)assert.ok(coverage[i].clear>=coverage[i-1].clear-.001,'开口不得倒退');
        assert.ok(coverage.at(-1).clear>.999,'结束前应已由几何完全揭开');
        assert.ok(coverage.every(c=>c.error===0));
      }
      await page.evaluate(()=>checkTimeline.time(checkTimeline.duration()));
      assert.equal(await page.locator('#intro').isVisible(),false);
      assert.equal(await page.locator('#destination').evaluate(el=>el.inert),false);
      await page.locator('#replay').click();
      assert.equal(await page.locator('#intro').isVisible(),true);
      await page.locator('#skip').click();
      assert.equal(await page.locator('#intro').isVisible(),false);
      assert.deepEqual(errors,[]);
      report.push({name,sizes,coverage});
      await page.close();
    }
    const reduced=await browser.newPage({reducedMotion:'reduce'});
    await reduced.goto('http://127.0.0.1:4175/');
    await reduced.waitForFunction(()=>!document.getElementById('boat-picker').disabled);
    assert.equal(await reduced.locator('#intro').isVisible(),false);
    const live=await browser.newPage({viewport:{width:1280,height:720}});
    await live.goto('http://127.0.0.1:4175/');
    await live.waitForFunction(()=>!document.getElementById('boat-picker').disabled);
    const stats=await live.evaluate(()=>new Promise(resolve=>{
      window.addEventListener('boat-wake-complete',()=>resolve(boatWake.getStats()),{once:true});
      boatWake.play();
    }));
    report.push({name:'live-playback',stats});
    fs.writeFileSync(path.join(out,'browser-report.json'),JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify(report,null,2));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
