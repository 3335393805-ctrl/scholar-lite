if(document.querySelector('.story-view')){
 const viewer=$('.story-view'), picture=viewer.querySelector('img')
 let images=[], current=0
 function showPhoto(n){
  current=(n+images.length)%images.length
  const img=images[current]
  picture.src=img.src
  picture.alt=img.alt
  viewer.querySelector('.photo-caption').textContent=img.alt.split(' · ')[root.lang==='en'?1:0]
  viewer.querySelector('.photo-index').textContent=(current+1)+' / '+images.length
  viewer.querySelectorAll('.photo-prev,.photo-next').forEach(btn=>btn.hidden=images.length===1)
 }
 all('.story-photo').forEach(b=>b.onclick=()=>{
   images=[...b.parentElement.querySelectorAll('img')]
   showPhoto(images.indexOf(b.querySelector('img')))
   viewer.showModal()
 })
 viewer.querySelector('.photo-close').onclick=()=>viewer.close()
 viewer.querySelector('.photo-prev').onclick=()=>showPhoto(current-1)
 viewer.querySelector('.photo-next').onclick=()=>showPhoto(current+1)
 viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showPhoto(current+(e.key==='ArrowLeft'?-1:1))}
 })
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
}
