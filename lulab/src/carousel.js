if($('.recent-controls')){
 const stage=$('.recent-stage'), track=$('.recent-slides'), play=$('.recent-play')
 const slides=all('.recent-slide'), dots=all('.recent-dot')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let current=0, timer, visible=false, playing=!reduced.matches, hovering=false
 function schedule(){
  clearTimeout(timer)
  const running=playing && visible && !hovering && !document.hidden && !$('.story-view').open
  track.setAttribute('aria-live',running?'off':'polite')
  if(running) timer=setTimeout(()=>select(current+1),6000)
 }
 function setPlaying(value){
  playing=value
  play.classList.toggle('paused',!playing)
  play.setAttribute('aria-label',playing?'暂停轮播 / Pause':'播放轮播 / Play')
  schedule()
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
 function manual(i){setPlaying(false);select(i)}
 $('.recent-prev').onclick=()=>manual(current-1)
 $('.recent-next').onclick=()=>manual(current+1)
 dots.forEach((dot,i)=>dot.onclick=()=>manual(i))
 play.onclick=()=>setPlaying(!playing)
 stage.addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
  e.preventDefault()
  const photo=track.contains(e.target)
  manual(current+(e.key==='ArrowRight'?1:-1))
  if(photo)slides[current].querySelector('button').focus({preventScroll:true})
  if(dots.includes(e.target))dots[current].focus({preventScroll:true})
 })
 stage.addEventListener('focusin',e=>{if(e.target!==play)setPlaying(false)})
 track.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovering=true;schedule()}})
 track.addEventListener('pointerleave',()=>{hovering=false;schedule()})
 let start
 track.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null;clearTimeout(timer)},{passive:true})
 track.addEventListener('touchcancel',()=>{start=null;schedule()})
 track.addEventListener('touchend',e=>{
  if(!start)return schedule()
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.3){
   if(e.cancelable)e.preventDefault()
   manual(current+(dx<0?1:-1))
  }else schedule()
 },{passive:false})
 document.addEventListener('visibilitychange',schedule)
 $('.story-view').addEventListener('close',schedule)
 reduced.addEventListener('change',()=>setPlaying(!reduced.matches))
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:0.2}).observe(stage)
 select(0)
 setPlaying(playing)
}
