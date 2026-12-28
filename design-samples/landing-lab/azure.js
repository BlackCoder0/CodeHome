(()=>{
 const el=document.querySelector('#landing')
 document.title='晓雨 · Blue Hour'
 el.className='azure'
 el.innerHTML=`<button class="azure-image" aria-label="切换日光和暮色" aria-pressed="false">
 <img src="azure-bloom.svg?v=2" alt="阵雨手执折扇，回望花海" draggable="false"></button>
 <article><h2>CodeRains</h2><p>你好，我是晓雨。<br>写代码，做网页，也记下一些喜欢的事。</p>
 <a href="https://github.com/BlackCoder0">GitHub ↗</a></article>
 <div class="azure-links"><button>切换暮色</button><a href="#projects">走进工作室　↓</a></div>`
 const picture=el.querySelector('.azure-image'),switcher=el.querySelector('.azure-links button')
 picture.onclick=switcher.onclick=()=>{
  const night=el.classList.toggle('dusk')
  picture.setAttribute('aria-pressed',night)
  switcher.textContent=night?'切换日光':'切换暮色'
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  el.onpointermove=e=>{
   const rect=el.getBoundingClientRect()
   picture.style.setProperty('--x',(e.clientX/rect.width-.5)*18+'px')
   picture.style.setProperty('--y',((e.clientY-rect.y)/rect.height-.5)*12+'px')
  }
  el.onpointerleave=()=>{picture.style.setProperty('--x','0px');picture.style.setProperty('--y','0px')}
 }
})()