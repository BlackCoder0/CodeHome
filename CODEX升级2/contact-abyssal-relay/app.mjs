import {RuinField} from './ruin-field.mjs';
import {progressAt} from './math.mjs';
import {EMAIL,FRIENDS} from './site-data.mjs';

const $=id=>document.getElementById(id);
const status=$('status'),signal=$('signal-state');
let field,signalTimer;
function acknowledge(text){
  signal.textContent=text;clearTimeout(signalTimer);
  signalTimer=setTimeout(()=>{signal.textContent='等待下一次回应';},4500);
}

async function init(){
  try{
    const [metaResponse,pointResponse]=await Promise.all([fetch('./assets/ruins.json'),fetch('./assets/ruins.points')]);
    if(!metaResponse.ok||!pointResponse.ok)throw new Error('点云资源加载失败');
    const [metadata,buffer]=await Promise.all([metaResponse.json(),pointResponse.arrayBuffer()]);
    field=new RuinField($('ruins'),new Float32Array(buffer),metadata);
    if(matchMedia('(pointer:coarse)').matches)$('scene-hint').textContent='轻触海床，唤醒沉睡的遗迹。';
    $('scan').disabled=false;$('motion').disabled=field.motion.matches;
    if(field.motion.matches)$('motion').textContent='静态模式';
    signal.textContent='信号仍可响应';
    document.documentElement.dataset.ready='true';
    window.ruinsLab={scan:()=>field.scan(),getStats:()=>field.getStats(),dispose:()=>field.dispose()};
  }catch(error){
    console.error(error);signal.textContent='遗迹暂未显影';
    status.textContent='点阵未能加载，联系接口和回声记录仍可使用。';
    document.documentElement.dataset.ready='fallback';
  }
}
$('scan').addEventListener('click',()=>{field?.scan();acknowledge('已收到你的声呐');});
$('ruins').addEventListener('ruin-scan',()=>acknowledge('已收到海床回声'));
$('motion').addEventListener('click',()=>{
  const paused=field.toggleMotion();$('motion').textContent=paused?'恢复海流':'静止海流';$('motion').setAttribute('aria-pressed',String(paused));
});
$('copy-email').addEventListener('click',async()=>{
  try{
    await navigator.clipboard.writeText(EMAIL);
    $('copy-word').textContent='已复制';status.textContent='邮箱地址已复制。';
    acknowledge('联络地址已取出');
    setTimeout(()=>{$('copy-word').textContent='复制';},2200);
  }catch{
    status.textContent='请长按或选中邮箱地址复制：'+EMAIL;
    $('email-address').style.userSelect='all';
  }
});

const wall=$('friend-wall');
for(const [index,friend] of FRIENDS.entries()){
  const link=document.createElement('a');link.className='friend-tile';link.href=friend.url;link.target='_blank';link.rel='noopener noreferrer';
  const coordinate=document.createElement('span');coordinate.className='coordinate';coordinate.textContent='COORDINATE / '+String(index+1).padStart(2,'0');
  const name=document.createElement('h3');name.textContent=friend.name;
  const description=document.createElement('p');description.textContent=friend.description;
  link.append(coordinate,name,description);$('friend-grid').append(link);
}
$('friend-count').textContent=String(FRIENDS.length).padStart(2,'0');
$('open-friends').addEventListener('click',()=>{wall.showModal();field?.scan();});
$('close-wall').addEventListener('click',()=>wall.close());
wall.addEventListener('click',event=>{
  if(event.target===wall){const r=wall.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)wall.close();}
});

function updateTime(){
  const values=progressAt(),labels=['day','week','month','year'];
  labels.forEach((key,i)=>{$(key+'-meter').value=values[i]*100;$(key+'-value').textContent=(values[i]*100).toFixed(1)+'%';});
  const elapsed=Math.max(0,Math.floor((Date.now()-new Date('2025-06-20T00:00:00+08:00').getTime())/86400000));
  $('uptime').textContent=elapsed+' 天';
}
updateTime();const timeInterval=setInterval(updateTime,30000);

const STORE='coderains-abyssal-echo-v1';
let echoes=[];
try{
  const records=JSON.parse(localStorage.getItem(STORE)||'[]');
  if(Array.isArray(records))echoes=records.filter(r=>r&&typeof r.name==='string'&&typeof r.message==='string'&&Number.isFinite(r.time)&&r.time>0&&r.time<=8.64e15&&r.message.trim()&&r.message.length<=280).slice(0,20);
}catch{ /* The local page remains usable when storage is unavailable or invalid. */ }
function renderEchoes(){
  $('echo-list').replaceChildren();
  for(const entry of echoes){
    const item=document.createElement('li');item.className='echo-entry';
    const header=document.createElement('header'),name=document.createElement('strong'),date=document.createElement('time'),message=document.createElement('p');
    name.textContent=entry.name.slice(0,20)||'一位途经者';
    date.dateTime=new Date(entry.time).toISOString();date.textContent=new Intl.DateTimeFormat('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(entry.time);
    message.textContent=entry.message;header.append(name,date);item.append(header,message);$('echo-list').append(item);
  }
  $('echo-count').textContent=String(echoes.length).padStart(2,'0');$('empty-echo').hidden=echoes.length>0;
}
renderEchoes();
$('echo-message').addEventListener('input',()=>{$('message-counter').textContent=$('echo-message').value.length+' / 280';});
$('echo-form').addEventListener('submit',event=>{
  event.preventDefault();
  const message=$('echo-message').value.trim();
  if(!message){$('echo-message').setCustomValidity('请写下一点内容。');$('echo-message').reportValidity();return;}
  $('echo-message').setCustomValidity('');
  echoes.unshift({name:$('echo-name').value.trim().slice(0,20),message:message.slice(0,280),time:Date.now()});echoes=echoes.slice(0,20);
  let saved=true;try{localStorage.setItem(STORE,JSON.stringify(echoes));}catch{saved=false;}
  renderEchoes();$('echo-form').reset();$('message-counter').textContent='0 / 280';
  $('form-status').textContent=saved?'回声已留在当前设备。':'设备存储不可用，本次回声只在本页显示。';
});
$('echo-message').addEventListener('input',()=>$('echo-message').setCustomValidity(''));
window.addEventListener('pagehide',()=>{field?.dispose();clearTimeout(signalTimer);clearInterval(timeInterval);},{once:true});
init();
