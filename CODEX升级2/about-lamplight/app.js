const $=s=>document.querySelector(s),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let scene=null,selected=0,outfits=[],enabled=true,loading=false,toastTimer;
let orbitPaused=false,orbitTime=0,orbitRaf=0,orbitLast=0,orbitHover=false,orbitVisible=true,orbitFrames=0;
const contacts=[];
window.aboutExperiment={getState:()=>({selected,outfits:outfits.length,enabled,loading,scene:scene?.getState(),orbitPaused,orbitFrames,reducedMotion:reduced.matches})};
function lightState(value){document.documentElement.style.setProperty('--lamp',value);document.documentElement.style.setProperty('--night',1-value);}
function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,3000);}
async function copyEmail(){try{await navigator.clipboard.writeText('2943984952@qq.com');toast('邮箱已复制：2943984952@qq.com');}catch{toast('请复制邮箱：2943984952@qq.com');}}
function switchLight(){enabled=!enabled;$('#light-switch').setAttribute('aria-pressed',String(enabled));$('#switch-label').textContent=enabled?'灯亮着':'星亮了';$('#light-note').textContent=enabled?'留一盏暖灯':'让星光接过夜晚';if(scene)scene.setLight(enabled);else lightState(enabled?1:0);}
$('#light-switch').addEventListener('click',switchLight);$('#lamp-reset').addEventListener('click',()=>scene?.reset());
const excerpts=['白发、蓝瞳，和一点恰到好处的浅浅微笑。','天青色等烟雨，而我在等你。','怕水的她，也在慢慢学会游泳。','把脑海里的想法，写成可以运行的代码。','换上高马尾，去追赶一点风。','深色长裙，和一句轻轻的「贵安」。','把熟悉的自己，换一种方式呈现。','对未知的好奇，也是一种日常。'];
function syncCopy(){const item=outfits[selected];$('#counter').textContent=`${String(selected+1).padStart(2,'0')} / 08`;$('#outfit-name').textContent=item.name;$('#excerpt').textContent=excerpts[selected];$('#art-open').setAttribute('aria-label',`放大查看阵雨的${item.name}原稿`);$('#card-dots').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));}
async function select(index){if(loading||!outfits.length)return;loading=true;$('#prev').disabled=$('#next').disabled=true;selected=(index+outfits.length)%outfits.length;syncCopy();const images=[];for(let i=0;i<3;i++){const item=outfits[(selected+i)%outfits.length],source=$(`#sheet-${i}`),img=source.querySelector('img');source.querySelector('.sheet-title').textContent=item.name;source.querySelector('.sheet-count').textContent=`${String((selected+i)%outfits.length+1).padStart(2,'0')} / 08`;img.src=item.src;images.push(img.decode());}try{await Promise.all(images);scene?.refresh();}catch{toast('图片加载失败，请重新选择服设。');}finally{loading=false;$('#prev').disabled=$('#next').disabled=false;}}
$('#prev').addEventListener('click',()=>select(selected-1));$('#next').addEventListener('click',()=>select(selected+1));
function showArt(){if(!outfits.length)return;const item=outfits[selected];$('#art-title').textContent=`阵雨 · ${item.name}`;$('#full-art').src=item.original;$('#full-art').alt=`阵雨的${item.name}原稿`;$('#original-link').href=item.original;$('#art-dialog').showModal();}
$('#art-open').addEventListener('click',showArt);
function appendRich(parent,text){for(const part of text.split(/(\[[^\]]+\]\(https:\/\/[^)]+\))/g)){const m=part.match(/^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/);if(m){const a=document.createElement('a');a.textContent=m[1];a.href=m[2];a.target='_blank';a.rel='noopener noreferrer';parent.append(a);}else parent.append(document.createTextNode(part));}}
$('#story-open').addEventListener('click',()=>{if(!outfits.length)return;const item=outfits[selected];$('#story-title').textContent=item.name;$('#story-text').replaceChildren();for(const line of item.quote.split('\n').filter(Boolean)){const p=document.createElement('p');appendRich(p,line);$('#story-text').append(p);}$('#story-dialog').showModal();});
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}}));

const links=[
 {name:'GitHub',icon:'github',url:'https://github.com/BlackCoder0',r:.18,period:15,phase:-30},
 {name:'Gitee',icon:'gitee',url:'https://gitee.com/code-liang',r:.18,period:15,phase:150},
 {name:'Bilibili',icon:'bilibili',url:'https://space.bilibili.com/335768850',r:.30,period:20,phase:-90},
 {name:'邮箱',icon:'email',action:copyEmail,r:.30,period:20,phase:30},
 {name:'Lofter',icon:'lofter',url:'https://xinjinjumin4775442.lofter.com',r:.30,period:20,phase:150},
 {name:'友链',icon:'links',action:()=>$('#friends-dialog').showModal(),r:.42,period:25,phase:-35},
 {name:'Steam',icon:'steam',url:'https://steamcommunity.com/profiles/76561199350235965/',r:.42,period:25,phase:145}
];
for(const item of links){const element=document.createElement(item.url?'a':'button');element.className='contact';element.setAttribute('aria-label',item.name==='邮箱'?'复制邮箱地址':item.name);if(item.url){element.href=item.url;element.target='_blank';element.rel='noopener noreferrer';}else{element.type='button';element.addEventListener('click',item.action);}const image=document.createElement('img');image.src=`./assets/icons/${item.icon}.svg`;image.alt='';const tip=document.createElement('span');tip.className='tip';tip.textContent=item.name;element.append(image,tip);element.addEventListener('pointerenter',()=>$('#contact-hint').textContent=item.name==='邮箱'?'点击复制邮箱':item.name);element.addEventListener('focus',()=>$('#contact-hint').textContent=item.name==='邮箱'?'点击复制邮箱':item.name);$('#contacts').append(element);contacts.push({...item,element});}
function drawOrbits(now){orbitRaf=0;const moving=!orbitPaused&&!orbitHover&&!reduced.matches&&!document.hidden&&orbitVisible;if(moving)orbitTime+=orbitLast?Math.min(now-orbitLast,50):0;orbitLast=now;const size=$('#stellar').clientWidth;for(const item of contacts){const angle=item.phase*Math.PI/180+orbitTime/(item.period*1000)*Math.PI*2;item.element.style.transform=`translate(${Math.cos(angle)*size*item.r}px,${Math.sin(angle)*size*item.r}px)`;}orbitFrames++;if(moving)orbitRaf=requestAnimationFrame(drawOrbits);}
function wakeOrbits(){if(!orbitRaf){orbitLast=0;orbitRaf=requestAnimationFrame(drawOrbits);}}
function stopOrbits(){cancelAnimationFrame(orbitRaf);orbitRaf=0;orbitLast=0;}
$('#orbit-toggle').addEventListener('click',()=>{orbitPaused=!orbitPaused;$('#orbit-toggle').textContent=orbitPaused?'继续公转':'暂停公转';$('#orbit-toggle').setAttribute('aria-pressed',String(orbitPaused));wakeOrbits();});
for(const event of ['pointerenter','focusin'])$('#stellar').addEventListener(event,()=>{orbitHover=true;stopOrbits();});
for(const event of ['pointerleave','focusout'])$('#stellar').addEventListener(event,()=>{queueMicrotask(()=>{orbitHover=$('#stellar').matches(':hover')||$('#stellar').contains(document.activeElement);if(!orbitHover)$('#contact-hint').textContent='我的互联网轨道';wakeOrbits();});});
const orbitResize=new ResizeObserver(wakeOrbits);orbitResize.observe($('#stellar'));const orbitObserver=new IntersectionObserver(entries=>{orbitVisible=entries[0].isIntersecting;if(orbitVisible)wakeOrbits();else stopOrbits();});orbitObserver.observe($('#stellar'));
document.addEventListener('visibilitychange',()=>{stopOrbits();if(!document.hidden)wakeOrbits();});function motionChange(){$('#orbit-toggle').disabled=reduced.matches;$('#orbit-toggle').textContent=reduced.matches?'静态星图':orbitPaused?'继续公转':'暂停公转';wakeOrbits();}reduced.addEventListener('change',motionChange);motionChange();
function fitFallback(){
 const stage=$('.stage'),mobile=stage.clientWidth<=700;
 const ph=Math.min(stage.clientHeight*(mobile?.40:.60),stage.clientWidth*(mobile?.88:.39)),pw=ph*560/820;
 const x=stage.clientWidth*(mobile?.61:.49),y=stage.clientHeight*(mobile?.59:.51);
 stage.style.setProperty('--paper-left',`${x-pw/2}px`);stage.style.setProperty('--paper-top',`${y-ph/2}px`);stage.style.setProperty('--paper-scale',ph/820);
 Object.assign($('#art-open').style,{left:`${x}px`,top:`${y}px`,width:`${pw}px`,height:`${ph}px`});
 Object.assign($('.card-controls').style,{left:`${x}px`,top:`${y+ph/2+20}px`});
}
function showFallback(){
 $('#scene-status').textContent='灯光暂不可用，当前显示纸面原稿。';$('#scene-canvas').hidden=true;$('#lamp-handle').hidden=true;$('#lamp-reset').disabled=true;$('#paper-sources').classList.add('fallback');fitFallback();
}
window.addEventListener('resize',()=>{if($('#paper-sources').classList.contains('fallback'))fitFallback();});
window.addEventListener('scene-fallback',showFallback);
try{const response=await fetch('./outfits.json');if(!response.ok)throw Error('Unable to load outfits');outfits=await response.json();outfits.forEach((item,i)=>{const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',`切换到${item.name}`);button.setAttribute('aria-pressed',String(i===0));button.addEventListener('click',()=>select(i));$('#card-dots').append(button);});syncCopy();const {createScene}=await import('./scene.js');scene=await createScene(lightState);scene.setLight(enabled);}catch(error){console.error(error);showFallback();}
window.addEventListener('pagehide',()=>{scene?.dispose();stopOrbits();orbitResize.disconnect();orbitObserver.disconnect();});
