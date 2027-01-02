(()=>{
const frame=document.getElementById('pixel-opening-frame')
const root=document.documentElement
const content=[...document.body.children].filter(e=>e!==frame&&!['SCRIPT','LINK','STYLE'].includes(e.tagName))
const intro=()=>root.classList.contains('pixel-intro')
function inert(value){for(const node of content)node.inert=value}
inert(intro())
function position(){
 const target=document.getElementById('stargaze')||document.getElementById('content')
 const y=target.getBoundingClientRect().top+scrollY-document.querySelector('.masthead').offsetHeight
 window.scrollTo({top:Math.max(0,y),behavior:'instant'})
}
function finish(){
 root.classList.remove('pixel-intro','opening-pending')
 inert(false)
 history.replaceState(null,'','#stargaze')
 const target=document.getElementById('stargaze')
 if(target){target.tabIndex=-1;target.focus({preventScroll:true})}
}
addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data?.type!=='coderains-opening')return
 const action=e.data.action
 if(action==='prepare')position()
 if(action==='entered')finish()
 if(action==='error')finish()
 if(action==='returned')inert(true)
})
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href="#top"]')
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault();e.stopImmediatePropagation()
 root.classList.add('pixel-intro')
 inert(true)
 history.replaceState(null,'','#top')
 frame.contentWindow.postMessage({type:'coderains-opening',action:'return'},location.origin)
},true)
// Deep links bypass the intro and retain their original section positioning.
if(!intro())frame.addEventListener('load',()=>{
 frame.contentWindow.postMessage({type:'coderains-opening',action:'dismiss'},location.origin)
},{once:true})
})()
