const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const root=document.documentElement;
try{if(localStorage.getItem('lu-lang')==='en')root.lang='en'}catch{}
function menu(open){$('#menu').setAttribute('aria-expanded',String(open));$('#nav').classList.toggle('open',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function refresh(){
 const pages=all('[data-page]');
 const page=pages.find(p=>p.dataset.page===location.hash.slice(1))||pages[0];
 pages.forEach(p=>p.hidden=p!==page);
 all('[data-id]').forEach(a=>{if(a.dataset.id===page.dataset.page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const en=root.lang==='en';
 document.title=page.dataset[root.lang]+' · '+(en?'Lu Lab | SUAT':'卢刚课题组 | 深圳理工大学');
 if($('#query')){$('#query').placeholder=en?'Title, author or journal':'搜索论文题目、作者或期刊';$('#year').options[0].text=en?'All years':'全部年份'}
 menu(false)
}
refresh();window.addEventListener('hashchange',()=>{if(!['#featured','#archive'].includes(location.hash)){refresh();scrollTo(0,0)}});
$('#nav').onclick=()=>menu(false);
$('#lang').onclick=()=>{root.lang=root.lang==='en'?'zh':'en';try{localStorage.setItem('lu-lang',root.lang)}catch{}refresh()};
if($('#query')){
 const entries=all('.pub-entry')
 function filter(){
  const q=$('#query').value.toLowerCase().trim(), y=$('#year').value
  let n=0
  for (const p of entries){
   p.hidden=!!((y&&p.dataset.year!==y)||!p.textContent.toLowerCase().includes(q))
   if(!p.hidden)n++
  }
  for(const group of all('.pub-year,.pub-group')) group.hidden=!group.querySelector('.pub-entry:not([hidden])')
  all('.pub-jump a').forEach(a=>{
   const count=$(a.hash).querySelectorAll('.pub-entry:not([hidden])').length
   a.hidden=!count
   a.querySelector('small').textContent=count
  })
  $('output').textContent=n
  $('#empty').hidden=n>0
 }
 $('#query').oninput=$('#year').onchange=filter
 filter()
 const viewer=$('#pub-view')
 all('.pub-zoom').forEach(btn=>btn.onclick=()=>{
   const source=btn.querySelector('img'), img=viewer.querySelector('img')
   img.src=source.src
   img.alt=source.alt
   viewer.querySelector('p').textContent=source.alt
   viewer.showModal()
 })
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()})
}
all('.zoom').forEach(b=>b.onclick=()=>{$('[data-page="gallery"] dialog img').src=b.querySelector('img').src;$('[data-page="gallery"] dialog').showModal()});
if($('.close'))$('.close').onclick=()=>$('[data-page="gallery"] dialog').close();
