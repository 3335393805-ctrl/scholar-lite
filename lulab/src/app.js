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
refresh();window.addEventListener('hashchange',()=>{refresh();scrollTo(0,0)});
$('#nav').onclick=()=>menu(false);
$('#lang').onclick=()=>{root.lang=root.lang==='en'?'zh':'en';try{localStorage.setItem('lu-lang',root.lang)}catch{}refresh()};
if($('#query')){
 function filter(){let n=0;all('[data-page="publications"] [data-year]').forEach(p=>{p.hidden=!!(($('#year').value&&p.dataset.year!==$('#year').value)||!p.textContent.toLowerCase().includes($('#query').value.trim().toLowerCase()));if(!p.hidden)n++});$('output').textContent=n;$('#empty').hidden=n>0}
 $('#query').oninput=$('#year').onchange=filter
}
all('.zoom').forEach(b=>b.onclick=()=>{$('dialog img').src=b.querySelector('img').src;$('dialog').showModal()});
if($('.close'))$('.close').onclick=()=>$('dialog').close();
