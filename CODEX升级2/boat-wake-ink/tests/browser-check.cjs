// Run separately with Playwright available: node tests/browser-check.cjs
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const out=path.resolve(__dirname,'../source/qa-ink');
fs.mkdirSync(out,{recursive:true});

(async()=>{
  const browser=await chromium.launch({headless:true});
  const report=[];
  try {
    for(const [name,viewport,query] of [
      ['desktop',{width:1280,height:720},''],
      ['mobile',{width:390,height:844},''],
      ['landscape',{width:844,height:390},''],
      ['wide',{width:1920,height:800},''],
      ['ultrawide',{width:2560,height:720},''],
      ['small',{width:320,height:640},''],
    ]) {
      const page=await browser.newPage({viewport,deviceScaleFactor:1});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
      await page.goto('http://127.0.0.1:4176/'+query);
      await page.waitForFunction(()=>document.getElementById('boat').style.visibility==='visible');
      await page.evaluate(()=>{
        boatWake.play();
        window.checkTimeline=gsap.globalTimeline.getChildren(false,false,true)[0];
        checkTimeline.pause().time(2.8);
      });
      assert.equal(await page.locator('#intro').isVisible(),true);
      assert.equal(await page.locator('#boat-picker').count(),0,'船型选择栏应从页面移除');
      assert.match(await page.locator('#boat').getAttribute('src'),/boat-tug-a\.png$/);
      const route=await page.evaluate(()=>{
        const center=()=>{
          const values=document.getElementById('boat').style.transform.match(/translate3d\(\s*([-\d.]+)px,\s*([-\d.]+)px/);
          if(!values)throw new Error('无法读取船的实际航线');
          return {x:Number(values[1]),y:Number(values[2])};
        };
        checkTimeline.time(1.6);const a=center();
        checkTimeline.time(4);const b=center();
        checkTimeline.time(2.8);const middle=center();
        return {angle:Math.atan2(a.y-b.y,b.x-a.x)*180/Math.PI,middle};
      });
      const diagonalAngle=Math.atan2(viewport.height,viewport.width)*180/Math.PI;
      const expectedAngle=Math.max(35,diagonalAngle);
      assert.ok(Math.abs(route.angle-expectedAngle)<.002,'实际航线应符合 35° 最低倾角（含 CSS 坐标舍入误差）');
      assert.ok(Math.abs(route.middle.x-viewport.width/2)<.002&&Math.abs(route.middle.y-viewport.height/2)<.002,'航线应穿过画面中心');
      await page.screenshot({path:path.join(out,name+'-sailing.png')});
      await page.evaluate(()=>{checkTimeline.time(.41);});
      await page.screenshot({path:path.join(out,name+'-sea.png')});
      await page.evaluate(()=>{checkTimeline.time(2.8);});
      const vessel=await page.locator('#boat').evaluate(img=>({
        src:img.getAttribute('src'),height:parseFloat(img.style.height),width:parseFloat(img.style.width),
      }));
      const expectedLength=Math.max(62,Math.min(94,Math.min(viewport.width,viewport.height)*.15))*14/8.8;
      assert.ok(Math.abs(vessel.height-expectedLength)<.002,'固定拖船应保持自身场景尺寸');
      assert.ok(Math.abs(vessel.width/vessel.height-.548105)<.00001);
      const coverage=[];
      for(const t of [.41,2.8,5.2,5.55,5.9,6.3,6.65,6.98]) {
        coverage.push(await page.evaluate(t=>{
          checkTimeline.time(t);
          const c=document.getElementById('ocean'),gl=c.getContext('webgl');
          let data;
          if(gl){data=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,data);}
          else data=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
          let opaque=0,white=0,clear=0,ink=0,paper=0;
          for(let i=0;i<data.length;i+=4){if(data[i+3]>230&&data[i]<90&&data[i+1]<100&&data[i+2]<110)ink++;if(data[i+3]>230&&data[i]>210&&data[i+1]>210&&data[i+2]>190)paper++;}
          for(let i=0;i<data.length;i+=4){if(data[i+3]>230)opaque++;if(data[i+3]<5)clear++;if(data[i]>200&&data[i+1]>220&&data[i+2]>220&&data[i+3]>200)white++;}
          const count=c.width*c.height;
          return {time:t,renderer:gl?'webgl':'2d',opaque:opaque/count,clear:clear/count,white: white/count,ink:ink/count,paper:paper/count,error:gl?gl.getError():0};
        },t));
        if(t>=5.2&&name!=='wide')await page.screenshot({path:path.join(out,name+'-open-'+t+'.png')});
      }
      {
        assert.ok(coverage[0].opaque>.99,'初始海面应完全遮挡');
        assert.ok(coverage[0].ink>.06&&coverage[0].ink<.4,'海面需要深墨排线与足够留白');
        assert.ok(coverage[0].paper>.5,'纸底应占画面主要部分');
        for(let i=3;i<coverage.length;i++)assert.ok(coverage[i].clear>=coverage[i-1].clear-.001,'开口不得倒退');
        assert.ok(coverage.at(-1).clear>.999,'结束前应已由几何完全揭开');
        assert.ok(coverage.every(c=>c.error===0));
      }
      await page.evaluate(()=>{checkTimeline.time(checkTimeline.duration());});
      assert.equal(await page.locator('#intro').isVisible(),false);
      assert.equal(await page.locator('#destination').evaluate(el=>el.inert),false);
      await page.locator('#replay').click();
      assert.equal(await page.locator('#intro').isVisible(),true);
      await page.locator('#skip').click();
      assert.equal(await page.locator('#intro').isVisible(),false);
      assert.deepEqual(errors,[]);
      report.push({name,route,vessel,coverage});
      await page.close();
    }
    const reduced=await browser.newPage({reducedMotion:'reduce'});
    await reduced.goto('http://127.0.0.1:4176/');
    await reduced.waitForFunction(()=>document.getElementById('boat').style.visibility==='visible');
    assert.equal(await reduced.locator('#intro').isVisible(),false);
    const live=await browser.newPage({viewport:{width:1280,height:720}});
    await live.goto('http://127.0.0.1:4176/');
    await live.waitForFunction(()=>document.getElementById('boat').style.visibility==='visible');
    const stats=await live.evaluate(()=>new Promise(resolve=>{
      window.addEventListener('boat-wake-complete',()=>resolve(boatWake.getStats()),{once:true});
      boatWake.play();
    }));
    report.push({name:'live-playback',stats});
    fs.writeFileSync(path.join(out,'browser-report.json'),JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify(report,null,2));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
