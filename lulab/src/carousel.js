if($('.recent-controls')){
 const stage=$('.recent-stage'), track=$('.recent-slides')
 const slides=all('.recent-slide'), dots=all('.recent-dot')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let current=0, timer, visible=false, touching=false
 function schedule(){
  clearTimeout(timer)
  const running=!reduced.matches && visible && !touching && !stage.querySelector(':focus-visible') && !document.hidden && !$('.story-view').open
  track.setAttribute('aria-live',running?'off':'polite')
  if(running) timer=setTimeout(()=>select(current+1),8000)
 }
 function select(index){
  current=(index+slides.length)%slides.length
  slides.forEach((slide,i)=>{
   slide.inert=i!==current
   slide.setAttribute('aria-hidden',String(i!==current))
   dots[i].setAttribute('aria-current',String(i===current))
  })
  schedule()
 }
 $('.recent-prev').onclick=()=>select(current-1)
 $('.recent-next').onclick=()=>select(current+1)
 dots.forEach((dot,i)=>dot.onclick=()=>select(i))
 stage.addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
  e.preventDefault()
  const photo=track.contains(e.target)
  select(current+(e.key==='ArrowRight'?1:-1))
  if(photo)slides[current].querySelector('button').focus({preventScroll:true})
  if(dots.includes(e.target))dots[current].focus({preventScroll:true})
 })
 stage.addEventListener('focusin',schedule)
 stage.addEventListener('focusout',()=>queueMicrotask(schedule))
 track.addEventListener('click',schedule)
 let start
 track.addEventListener('touchstart',e=>{touching=true;start=e.touches.length===1?e.touches[0]:null;clearTimeout(timer)},{passive:true})
 track.addEventListener('touchcancel',()=>{touching=false;start=null;schedule()})
 track.addEventListener('touchend',e=>{
  touching=false
  if(!start)return schedule()
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.3){
   if(e.cancelable)e.preventDefault()
   select(current+(dx<0?1:-1))
  }else schedule()
 },{passive:false})
 document.addEventListener('visibilitychange',schedule)
 $('.story-view').addEventListener('close',schedule)
 reduced.addEventListener('change',schedule)
 new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=0.2;schedule()},{threshold:0.2}).observe(stage)
 select(0)
}
