const {chromium}=require('playwright')
const fs=require('fs')
const path=require('path')
const {pathToFileURL}=require('url')
const root=path.resolve(__dirname,'..')
const cursor=`
addEventListener('DOMContentLoaded',()=>{
 const style=document.createElement('style')
 style.textContent='#video-pointer{position:fixed;left:0;top:0;width:25px;height:31px;z-index:2147483647;pointer-events:none;filter:drop-shadow(0 1px 2px #0007);opacity:0;transform:translate(-80px,-80px)}#video-pointer.held:after{content:"";position:absolute;left:-9px;top:-9px;width:28px;height:28px;border:2px solid #6ac7ff;border-radius:50%;background:#71c5ff20}html,body,#scene,canvas{cursor:none!important}'
 document.head.append(style)
 const pointer=document.createElement('div')
 pointer.id='video-pointer'
 pointer.innerHTML='<svg width="25" height="31" viewBox="0 0 25 31"><path d="M3 2 L3 24 L9 18 L14 29 L19 26 L14 16 L23 15 Z" fill="white" stroke="#14283b" stroke-width="1.7" stroke-linejoin="round"/></svg>'
 document.body.append(pointer)
 addEventListener('pointermove',e=>{pointer.style.opacity=1;pointer.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{capture:true})
 addEventListener('pointerdown',()=>pointer.classList.add('held'),{capture:true})
 addEventListener('pointerup',()=>pointer.classList.remove('held'),{capture:true})
})
`
async function glide(page,a,b,time=260,steps=12){
 for(let i=1;i<=steps;i++){
  const u=i/steps,t=u*u*(3-2*u)
  await page.mouse.move(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
  await page.waitForTimeout(time/steps)
 }
}
async function drag(page,a,b,time=290){
 await page.mouse.move(...a)
 await page.mouse.down()
 await glide(page,a,b,time,14)
 await page.mouse.up()
}
async function film(browser,n){
 const context=await browser.newContext({viewport:{width:1920,height:1080},deviceScaleFactor:1,recordVideo:{dir:path.join(__dirname,'raw'),size:{width:1920,height:1080}}})
 await context.addInitScript(cursor)
 const page=await context.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const start=Date.now()
 await page.goto(pathToFileURL(path.join(root,'v'+n,'index.html')).href,{waitUntil:'load'})
 const load=(Date.now()-start)/1000
 let ready
 if(n<3){
  await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:25000})
  ready=(Date.now()-start)/1000
  await page.waitForTimeout(650)
  await page.mouse.move(960,520)
  await glide(page,[960,520],[1200,330],260)
  await glide(page,[1200,330],[720,670],330)
  await glide(page,[720,670],[1010,480],250)
  await drag(page,[850,560],[1025,505],300)
  await page.waitForTimeout(240)
  await drag(page,[1040,480],[875,575],280)
  await page.waitForTimeout(280)
  await page.mouse.click(960,520)
  await page.waitForTimeout(690)
  await glide(page,[960,520],[1120,390],180)
  await drag(page,[1050,510],[900,460],270)
  await page.waitForTimeout(260)
  await page.mouse.click(960,520)
  await page.waitForTimeout(700)
  await drag(page,[880,490],[1045,540],270)
  await page.waitForTimeout(230)
  await drag(page,[1020,540],[870,490],270)
  await page.waitForTimeout(250)
  await glide(page,[870,490],[960,540],230)
  await page.waitForTimeout(900)
 }else{
  await page.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:40000})
  ready=(Date.now()-start)/1000
  await page.waitForTimeout(950)
  await page.mouse.move(1000,650)
  await glide(page,[1000,650],[1360,430],350)
  await page.waitForTimeout(450)
  // Use the original click-to-enter interaction to record the full passage.
  await glide(page,[1360,430],[1030,610],240)
  await page.mouse.click(1030,610)
  await page.waitForFunction(()=>!document.documentElement.classList.contains('in-intro'),null,{timeout:12000})
  const entered=await page.locator('html').evaluate(e=>!e.classList.contains('in-intro'))
  if(!entered)throw new Error('Crossing did not enter content')
  await page.mouse.move(1560,880)
  await page.waitForTimeout(1250)
 }
 const duration=(Date.now()-start)/1000
 const video=page.video()
 await context.close()
 await video.saveAs(path.join(__dirname,'raw','v'+n+'.webm'))
 const result={version:n,load,ready,duration,errors}
 fs.writeFileSync(path.join(__dirname,'raw','v'+n+'.json'),JSON.stringify(result,null,2))
 console.log(JSON.stringify(result))
}
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']})
 try{
  for(const n of (process.argv[2]?[Number(process.argv[2])]:[1,2,3]))await film(browser,n)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
