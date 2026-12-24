import {interfaceArt,membraneArt} from './research-art.mjs'
import fs from 'node:fs'
import bib from './bibtex.cjs'
const read=f=>fs.readFileSync(f,'utf8'), json=f=>JSON.parse(read(f))
// Restore ['gallery','课题组生活','Gallery'] before Join Us to re-enable the archived section.
export const pages=[['home','首页','Home'],['pi','导师介绍','PI'],['team','团队成员','Team'],['research','研究方向','Research'],['publications','科研成果','Publications'],['news','新闻动态','News'],['join','加入我们','Join Us']]
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const B=(z,e)=>`<span lang="zh">${z}</span><span lang="en">${e}</span>`
const T=pair=>B(...pair.map(esc)), profile='https://suat-sz.edu.cn/swyxgcxy/info/1052/1259.htm',fund='https://suat-sz.edu.cn/swyxgcxy/info/1023/1360.htm'
const link=(url,z,e)=>`<a class="link" href="${url}">${B(z,e)} ↗</a>`
const list=bib.toJSON(read('citations.bib')).filter(x=>x.entryTags?.title).map(x=>Object.fromEntries(Object.entries(x.entryTags).map(([k,v])=>[k.toLowerCase(),esc(v.replace(/[{}]/g,''))]))).sort((a,b)=>b.year-a.year)
// Curated from the faculty profile. Keep selections independent of BibTeX order.
const selectedPapers=['10.1038/s41467-025-57353-0','10.1126/sciadv.aea3097','10.1039/d5ee03350k']
  .map(doi=>list.find(p=>p.doi?.trim().toLowerCase()===doi)).filter(Boolean)
const papers=(arr,highlightPI=false)=>arr.map(p=>`<article class="paper" data-year="${p.year}"><div><b>${p.journal}</b><br>${p.year} · ${p.volume||''} ${p.pages||''}</div><div><h3>${p.doi?'<a href="https://doi.org/'+p.doi+'">'+p.title+' ↗</a>':p.title}</h3><small>${(p.author||'').split(' and ').map(a=>a.split(', ').reverse().join(' ')).map(name=>highlightPI && name==='Gang Lu'?'<strong>Gang Lu</strong>':name).join(', ')}</small></div></article>`).join('')
const project=B('动态共价交联水凝胶的构筑及其口腔生物膜精准干预机制','Dynamic covalently crosslinked hydrogels for targeted intervention in oral biofilms')
const news=json('news.json').sort((a,b)=>b.date.slice(0,7).localeCompare(a.date.slice(0,7)))
function newsEntry({date,title,description,photos=[]}){
 const media=photos.length?`<div class="story-media count-${photos.length}">${photos.map(({file,alt})=>
  `<button class="story-photo" type="button" aria-haspopup="dialog" aria-label="放大照片 / Enlarge · ${esc(alt.join(' · '))}"><img src="${esc(file)}" alt="${esc(alt.join(' · '))}" loading="lazy"></button>`).join('')}</div>`:''
 const stamp=`<time datetime="${date}">${date}</time>`
 return `<article class="story ${media?'illustrated':'brief'}">${media||stamp}<div class="story-text">${media?stamp:''}<h3>${T(title)}</h3>${description?'<p>'+T(description)+'</p>':''}</div></article>`
}
const stories=()=>`<div class="stories">${news.map(newsEntry).join('')}</div>`
const recentNews=news.filter(item=>item.photos?.length).slice(0,7)
const newsCarousel=recentNews.length?`<section class="recent" aria-labelledby="recent-heading">
 <div class="recent-head"><h2 id="recent-heading">${B('新闻动态','Recent News')}</h2>${link('@news','查看全部','View all')}</div>
 <div class="recent-stage">
  <div class="recent-slides" aria-live="off">
   ${recentNews.map(({date,title,photos:[{file,alt}]},i)=>`<figure class="recent-slide" aria-hidden="${i!==0}">
    <button class="story-photo" type="button" aria-haspopup="dialog" aria-label="放大照片 / Enlarge · ${esc(alt.join(' · '))}"><img loading="lazy" src="${esc(file)}" alt="${esc(alt.join(' · '))}"></button>
    <figcaption><time datetime="${date}">${date}</time><h3>${T(title)}</h3></figcaption>
   </figure>`).join('')}
  </div>
  ${recentNews.length>1?`<button class="recent-prev" type="button" aria-label="上一条新闻 / Previous news"></button>
  <button class="recent-next" type="button" aria-label="下一条新闻 / Next news"></button>
  <div class="recent-controls">
   ${recentNews.map(({title},i)=>`<button class="recent-dot" type="button" aria-label="${i+1} / ${recentNews.length} · ${esc(title.join(' · '))}" aria-current="${i===0}"></button>`).join('')}
  </div>`:''}
 </div>
</section>`:''
const newsViewer=`<dialog class="story-view" aria-label="新闻照片 / News photos">
 <div class="photo-bar"><span class="photo-index"></span><button type="button" class="photo-close">${B('关闭','Close')} ×</button></div>
 <img alt="">
 <div class="photo-bar"><button type="button" class="photo-prev" aria-label="上一张 / Previous">←</button><span class="photo-caption"></span><button type="button" class="photo-next" aria-label="下一张 / Next">→</button></div>
</dialog>`
const two=`<div class="cols"><article><em>01　 BIOINTERFACES</em><h3>${B('动态超分子软物质与生物界面','Dynamic soft matter and biointerfaces')}</h3><p>${B('在唾液冲刷和反复咀嚼下，材料怎样才能牢固地留在牙面？我们研究可逆分子网络如何在受力后重新结合，开发用于龋齿防治的仿生水凝胶和功能涂层。','How can a coating stay on teeth through saliva flow and chewing? We study how reversible networks reassemble under stress and design hydrogels and coatings for caries prevention and treatment.')}</p></article><article><em>02　 MEMBRANES</em><h3>${B('超分子组装膜与多维分离','Supramolecular membranes and separation')}</h3><p>${B('如何让目标分子快速通过膜，同时减少蛋白质在膜表面的沉积？我们调节表面化学和孔道结构，研究物质输运、分离选择性与长期稳定性之间的关系。','How can a membrane transport selected molecules rapidly while limiting protein deposition? We investigate how surface chemistry and pore structure govern transport, selectivity and long-term stability.')}</p></article></div>`

const heading=(z,e,id)=>`<div class="heading"><h2>${B(z,e)}</h2>${id?link('@'+id,'查看全部','View all'):''}</div>`
const join=`<section class="tint"><h2>${B('加入卢刚课题组','Join Lu Lab')}</h2><p>${B('招收博士生、硕士生、本科生及访问学生，长期招聘研究助理教授、博士后和研究助理。','We welcome PhD, master’s, undergraduate and visiting students, research assistant professors, postdoctoral researchers and research assistants.')}</p>${link('@join','了解招生、招聘与申请方式','Positions and applications')}</section>`
const timeline=rows=>rows.map(([t,z,e])=>`<div class="item"><time>${t}</time><div>${B(z,e)}</div></div>`).join('')

// DOI metadata follows the PI's CV, independent of the order of BibTeX entries.
const catalog=json('publication-media.json')
const positions=Object.keys(catalog)
const records=list.map(p=>{
  const key=p.doi?.trim().toLowerCase()
  return {...p,...catalog[key],rank:catalog[key]?positions.indexOf(key):-1}
})
const highlights=records.filter(p=>p.featured).sort((a,b)=>a.rank-b.rank)
const archive=records.filter(p=>!p.featured).sort((a,b)=>b.year-a.year||a.rank-b.rank)
const years=arr=>[...new Set(arr.map(p=>p.year))]
function publication(p){
  const doi='https://doi.org/'+p.doi
  const title=p.title.replaceAll('‐','-')
  const authors=(p.author||'').split(' and ').map(a=>a.split(', ').reverse().join(' ')).map(a=>a==='Gang Lu'?'<strong>Gang Lu</strong>':a).join(', ')
  const label=p.scheme?B('示意图 1','Scheme 1'):p.abstract?B('图文摘要','Graphical abstract'):B('图 1','Fig. 1')
  const credit=p.license?`<a href="https://creativecommons.org/licenses/${p.license}/${p.version}/" target="_blank" rel="noopener">CC ${p.license.toUpperCase()} ${p.version}</a>`:p.manuscript?`<a href="${p.manuscript}" target="_blank" rel="noopener">${B('作者稿','Manuscript')}</a>`:''
  const cover=p.image?`<button class="pub-zoom" aria-label="放大 / Enlarge · ${title}"><img loading="lazy" src="${p.image}" alt="${p.scheme?'Scheme 1':p.abstract?'Graphical abstract':'Figure 1'} · ${title}"><span aria-hidden="true">⤢</span></button>`:`<a class="pub-topic" href="${p.doi?doi:'#'}" target="_blank" rel="noopener"><span>${p.year}　/　${p.volume||''}</span><b>${p.topic?T(p.topic):p.journal}</b><i></i></a>`
  return `<article class="pub-entry" data-year="${p.year}" data-doi="${p.doi||''}">
    <div class="pub-visual">${cover}</div>
    <div class="pub-body">
      <div class="pub-meta"><b>${p.journal}</b>　${p.year}${p.online?B(' 在线发表',' online'):''} · ${p.volume||''}${p.pages?', '+p.pages.replace('-','–'):''}</div>
      <h3>${p.doi?`<a href="${doi}" target="_blank" rel="noopener">${title} <span>↗</span></a>`:title}</h3>
      <div class="pub-authors">${authors}</div>
      <div class="pub-source">${p.doi?`<a href="${doi}" target="_blank" rel="noopener">DOI　${p.doi}</a>`:''}${p.image?`<span>·</span>${label} ${credit}`:''}</div>
    </div>
  </article>`
}
const pubPage=`<section class="pub-page">
  <div class="pub-bar">
    <div class="pub-jump"><a href="#featured">${B('代表作','Selected papers')} <small>${highlights.length}</small></a><a href="#archive">${B('其他论文','Other papers')} <small>${archive.length}</small> ↓</a></div>
    <div class="tools"><input type="search" id="query" aria-label="搜索论文 Search papers"><select id="year" aria-label="年份 Year"><option value="">全部年份 / All years</option>${years(records).map(y=>'<option>'+y+'</option>').join('')}</select><output aria-live="polite">${records.length}</output></div>
  </div>
  <p id="empty" hidden>${B('没有匹配的论文，请更换关键词或年份。','No matches. Try a different keyword or year.')}</p>
  <div class="pub-group" id="featured">
    <h2>${B('代表作','Selected publications')}</h2>
    ${highlights.map(publication).join('')}
  </div>
  <div class="pub-group" id="archive">
    <h2>${B('其他论文','Other publications')}</h2>
    ${years(archive).map(y=>`<div class="pub-year"><h3>${y}</h3><div>${archive.filter(p=>p.year===y).map(publication).join('')}</div></div>`).join('')}
  </div>
  <dialog id="pub-view"><form method="dialog"><button aria-label="关闭 Close">${B('关闭','Close')} ×</button></form><img alt=""><p></p></dialog>
  ${heading('科研项目','Research project')}<p>${project}</p>${link(fund,'深圳市自然科学基金面上项目 · 2026','Shenzhen Natural Science Foundation · 2026')}<p>${link(profile,'专利与荣誉 · 学院主页','Patents and honors · Faculty profile')}</p>
</section>`

const membraneWave=`<svg class="membrane" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
  <path fill="#d9d6f2" d="M0 3C382 -17 723 137 1440 106V160H0Z"/>
  <path fill="#aea9df" d="M0 17C483 1 795 153 1440 89V160H0Z"/>
  <path fill="#8ccdc9" d="M0 58C584 -67 902 190 1440 69V160H0Z"/>
  <path fill="#7064b4" d="M0 35C408 14 858 178 1440 97V160H0Z"/>
  <path fill="#392e79" d="M0 51C430 27 853 190 1440 112V160H0Z"/>
  <g fill="none" stroke="white" stroke-width="1.1" opacity=".68">
   ${Array.from({length:9},(_,i)=>`<path d="M0 ${23+5*i}C440 ${1-3*i} 922 ${185+i*3} 1440 ${78+5*i}"/>`).join('')}
  </g>
 </svg>`
const members=json('team.json')
function memberSection(group,zh,en){
 const people=members.filter(m=>m.group===group)
 if(!people.length)return ''
 return `<section class="member-group" aria-labelledby="${group}">
  <h2 id="${group}">${B(zh,en)}</h2>
  <div class="member-grid">
   ${people.map(m=>`<article class="member">
    <img src="${esc(m.photo)}" alt="" width="160" height="200" decoding="async">
    <div class="member-info">
     <h3>${T(m.name || m.role)}${m.name? `<small lang="en">${esc(m.name[1])}</small>`:''}</h3>
     ${m.name && m.role?`<p class="member-role">${T(m.role)}</p>`:''}
     ${m.school?`<p class="member-school">${T(m.school)}</p>`:''}
     ${m.year?`<p class="member-year">${B(esc(m.year)+' 年加入','Joined in '+esc(m.year))}</p>`:''}
     ${m.profile?link('@pi','导师介绍','View profile'):''}
    </div>
   </article>`).join('')}
  </div>
 </section>`
}

const blocks={
home:read('src/home.html')+`<section class="home-research" aria-labelledby="topics-title">
 <div class="home-heading"><h2 id="topics-title">${B('研究方向','Research')}</h2>${link('@research','查看全部','View all')}</div>
 <p class="overview">${B('卢刚课题组隶属深圳理工大学生物医学工程学院。我们研究超分子网络在水和外力作用下如何重组，以及这种变化如何影响界面黏附与分子输运。','Based at the Faculty of Biomedical Engineering, Shenzhen University of Advanced Technology, we study how water and mechanical forces reshape supramolecular networks and influence adhesion and molecular transport.')}</p>
 <div class="topics">
  <article>${interfaceArt()}
   <h3>${B('动态超分子软物质与生物界面','Dynamic soft matter and biointerfaces')}</h3>
   <p>${B('从分子间可逆作用出发，我们设计黏附水凝胶和功能涂层，探索如何让材料在唾液冲刷和反复咀嚼下仍能附着于牙面，用于龋齿防治。','We use reversible molecular interactions to design hydrogels and coatings for caries prevention, studying how they adhere to teeth under saliva flow and repeated chewing.')}</p>
  </article>
  <article>${membraneArt()}
   <h3>${B('超分子组装膜与多维分离','Supramolecular membranes and separation')}</h3>
   <p>${B('我们通过调节膜表面化学和纳米孔道结构，研究水、离子与溶质的选择性传输，探索血液透析、水净化和能源器件中的分离技术。','We tune surface chemistry and nanochannel structure to control the transport of water, ions and solutes in membranes for dialysis, water purification and energy devices.')}</p>
  </article>
 </div>
</section>
${newsCarousel}
<section class="campus">
 <img src="news/campus.webp" loading="lazy" alt="深圳理工大学校园 · SUAT campus">
 <div class="invitation">
  <h2>${B('加入卢刚课题组','Join Lu Lab')}</h2>
  <p>${B('欢迎博士生、硕士生、本科生和访问学生加入。课题组长期招聘研究助理教授、博士后和研究助理。','We welcome PhD, master’s, undergraduate and visiting students. We also recruit research assistant professors, postdoctoral researchers and research assistants year-round.')}</p>
  <a class="cta" href="@join">${B('了解招生与招聘','Explore openings')} <span aria-hidden="true">↗</span></a>
 </div>
 ${membraneWave}
</section>`,

pi:`<section>
<div class="profile">
  <img src="gang-lu.png" width="417" height="555" alt="卢刚 · Gang Lu">
  <div class="bio">
    <div class="pi-name">
    <em>PRINCIPAL INVESTIGATOR</em>
    <h2>${B('卢刚','Gang Lu')}</h2>
    <strong>${B('教研助理教授、<span style="white-space:nowrap">特聘副教授</span>、<span style="white-space:nowrap">博士生导师</span>','Assistant Professor · Specially Appointed Associate Professor · PhD Supervisor')}</strong>
    <div>${B('深圳理工大学<span class="pi-divider"> · </span><span class="pi-faculty">生物医学工程学院</span>','Faculty of Biomedical Engineering · Shenzhen University of Advanced Technology')}</div>
    </div>
    <p>${B('卢刚于 2023 年获香港城市大学生物医学博士学位，先后在香港生产力促进局、香港城市大学和美国宾夕法尼亚大学从事博士后研究，2026 年加入深圳理工大学。','Gang Lu earned his PhD in Biomedical Sciences from City University of Hong Kong in 2023. He held postdoctoral positions at the Hong Kong Productivity Council, City University of Hong Kong and the University of Pennsylvania before joining Shenzhen University of Advanced Technology in 2026.')}</p>
    <p>${B('他研究超分子聚合物中可逆键的重组如何影响湿态黏附和膜内物质输运，并据此开发防龋仿生涂层及用于血液透析和水净化的分离膜。','He studies how reversible bonds in supramolecular polymers rearrange to control wet adhesion and transport through membranes. His group designs biomimetic coatings for dental caries prevention and membranes for hemodialysis and water purification.')}</p>
    <strong class="pi-email">lugang@suat-sz.edu.cn</strong>
  </div>
</div>
${heading('代表论文','Selected papers','publications')}${papers(selectedPapers,true)}</section>`,
team:memberSection('researchers','导师与博士后','Faculty & Postdocs')+memberSection('students','学生','Students')+join,
research:`<section>${two}<div class="cols"><article><h3>${B('口腔环境中的黏附与自修复','Adhesion and self-repair in the mouth')}</h3><p>${B('通过调节可逆交联点的数量和寿命，研究水凝胶对组织形变的适应性。评价材料在湿态下的黏附、自愈合与主动抗菌性能，同时考察降解产物的安全性及免疫反应。','We vary the density and lifetime of reversible crosslinks to study how gels follow tissue deformation. We examine wet adhesion, self-healing and antibacterial activity alongside degradation safety and immune response.')}</p>${link('https://doi.org/10.1126/sciadv.aea3097','延伸阅读 · 限域水合与水下黏附','Read about confined hydration')}</article><article><h3>${B('从医疗分离到水与能源','From medical devices to water and energy')}</h3><p>${B('面向血液透析与体外膜肺氧合（ECMO），研究膜与血液接触时的抗污染和传质性能。面向水净化、环境修复与能源转换，研究亚纳米通道如何筛分溶质并调控离子传导。','We study fouling and mass transfer in membranes for hemodialysis and extracorporeal membrane oxygenation (ECMO). We also investigate solute sieving and ion transport in subnanometer channels for water treatment, remediation and energy conversion.')}</p>${link('https://doi.org/10.1038/s41467-025-61352-6','延伸阅读 · 反渗透脱盐膜','Read about reverse osmosis')}</article></div></section>`,
publications:pubPage,
news:`<section class="news-page">${stories()}</section>`,
gallery:`<section>${json('gallery.json').map(m=>`<figure><img src="${esc(m.photo)}" alt="${esc(m.caption[0])}"><figcaption>${T(m.caption)}</figcaption></figure>`).join('')}<em>RESEARCH GALLERY</em><h2>${B('科研影像','Research in images')}</h2><div class="cols">${[1,3].map((n,i)=>`<figure><button class="zoom" aria-label="放大 Figure ${n}"><img src="fig${n}.png" alt="Figure ${n}"></button><figcaption>Fig. ${n}　${i?B('剪切速率与微观结构','Shear rate and microstructure'):B('超分子低聚物的设计与组装','Oligomer design and assembly')}　⤢</figcaption></figure>`).join('')}</div><p>${link('https://doi.org/10.1038/s41467-025-63123-9','卢刚等','Gang Lu et al.')} · Nature Communications 16, 7754 (2025) · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p><dialog><button class="close">${B('关闭','Close')} ×</button><img alt="Research figure"></dialog></section>`,
join:`<section class="join-lead" aria-labelledby="join-name">
 <div class="lab-scene">
  <img src="news/demo.webp" alt="课题组成员在实验室演示材料测试 · Materials testing in Lu Lab">
  <svg class="interface-edge" viewBox="0 0 200 500" preserveAspectRatio="none" aria-hidden="true">
   <path fill="#76ccc6" opacity=".63" d="M0 0H165C117 151 -19 217 107 500H0Z"/>
   <path fill="#e1dcf5" opacity=".93" d="M0 0H114C103 172 -19 196 141 500H0Z"/>
   <path fill="#f8f8fd" d="M0 0H138C95 158 -37 233 88 500H0Z"/>
   <path fill="none" stroke="#8273bf" stroke-width="1.2" d="M104 0C78 150 -41 225 122 500"/>
  </svg>
 </div>
 <div class="join-copy">
  <div class="join-heading"><h1 id="join-name">${B("加入我们","Join Lu Lab")}</h1><span lang="zh" class="join-en" aria-hidden="true">Join Lu Lab</span></div>
  <h2>${B("招聘方向","Research areas")}</h2>
<div class="areas">
<article><svg viewBox="0 0 80 72" aria-hidden="true">
 <path fill="#eee9fa" stroke="none" d="M7 45 Q27 34 50 43T75 41V56Q59 66 39 57T7 59Z"/>
 <path d="M6 46Q24 36 41 43T74 42M6 57Q24 47 41 54T74 53"/>
 <path d="M18 42C3 25 31 31 20 13M39 42C52 31 25 28 38 17S53 20 52 22M58 46C51 33 74 34 65 17"/>
 <g fill="#138986" stroke="white" stroke-width="1.5"><circle cx="20" cy="13" r="4.5"/><circle cx="52" cy="22" r="4.5"/><circle cx="65" cy="17" r="4.5"/></g>
 <g fill="#533591" stroke="none"><circle cx="18" cy="42" r="3"/><circle cx="39" cy="42" r="3"/><circle cx="58" cy="46" r="3"/></g>
</svg><div><h3>${B("高分子材料表界面","Polymer surfaces and interfaces")}</h3><p>${B("高分子合成与表面功能化，研究材料在复杂环境中的黏附、稳定性与安全性。","Polymer synthesis and surface modification for adhesion, stability and safety in complex environments.")}</p></div></article>
<article><svg viewBox="0 0 80 72" aria-hidden="true">
 <path fill="#e2f4f2" stroke="#198784" d="M6 40Q26 29 42 40T74 39V54Q57 64 41 54T6 55Z"/>
 <path stroke="#198784" d="M11 48Q23 41 40 49T69 48"/>
 <path fill="#f1edfb" d="M6 34Q24 23 41 34T74 33L60 15Q51 22 38 15T10 15Z"/>
 <path d="M16 23L25 22Q30 17 35 24L39 28Q42 31 45 25T54 25L60 26"/>
 <g fill="#168785" stroke="white" stroke-width="1.5"><circle cx="16" cy="23" r="4"/><circle cx="60" cy="26" r="4"/></g>
 <path d="M50 9L53 4M60 9L65 6"/>
</svg><div><h3>${B("生物材料与生物电子","Biomaterials and bioelectronics")}</h3><p>${B("设计动态水凝胶与功能涂层，用于口腔生物膜干预和柔性生物电子器件。","Dynamic hydrogels and functional coatings for oral biofilm control and flexible bioelectronics.")}</p></div></article>
<article><svg viewBox="0 0 80 72" aria-hidden="true">
 <path fill="#ece7fa" d="M7 33L24 22H72L56 33Z"/>
 <path fill="#d4c8f1" d="M56 33L72 22V34L56 45Z"/>
 <path fill="#faf8ff" d="M7 33H56V45H7Z"/>
 <path fill="#fff" d="M14 33V45M27 33V45M40 33V45M51 33V45"/>
 <g fill="white" stroke-width="1.6"><ellipse cx="22" cy="27.5" rx="4.8" ry="2.1"/><ellipse cx="37" cy="27.5" rx="4.8" ry="2.1"/><ellipse cx="52" cy="27.5" rx="4.8" ry="2.1"/></g>
 <g fill="#158481" stroke="white" stroke-width="1.2"><circle cx="22" cy="13" r="4"/><circle cx="37" cy="8" r="3.5"/><circle cx="50" cy="15" r="5"/><circle cx="21" cy="55" r="3.5"/><circle cx="48" cy="61" r="3.5"/></g>
 <path stroke="#158481" d="M36 15V21M33 18L36 21L39 18M33 49V62M29 58L33 62L37 58"/>
</svg><div><h3>${B("膜分离与离子传输","Membrane separation and ion transport")}</h3><p>${B("开发超分子组装膜，用于血液透析、水净化和能源器件中的离子传输。","Supramolecular membranes for hemodialysis, water purification and ion transport in energy devices.")}</p></div></article>
</div>
</div></section>
<section class="recruit"><div>
<h2>${B("招生与招聘","Openings")}</h2>
<p><strong>${B("学生招生","Students")}</strong> ${B("招收博士生、硕士生，欢迎本科生参加科研训练，在读硕士生和博士生可申请访问交流。","We welcome PhD and master’s applicants, undergraduates seeking research experience and visiting graduate students.")}</p>
<p><strong>${B("科研岗位","Research positions")}</strong> ${B("长期招聘研究助理教授、博士后和研究助理。","We recruit research assistant professors, postdoctoral researchers and research assistants year-round.")}</p>
<p>${B("欢迎化学、化工、高分子、材料、生物医学工程及微生物学等相关专业的同学和研究人员联系。","We welcome applicants in chemistry, chemical engineering, polymer science, materials science, biomedical engineering, microbiology and related fields.")}</p>
</div><div class="apply">
<h2>${B("申请方式","How to apply")}</h2>
<div class="mail-line">
 <strong class="address">lugang@suat-sz.edu.cn</strong>
 <button type="button" class="copy-mail" aria-label="复制邮箱 / Copy email" title="复制邮箱 / Copy email">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="13" height="14" rx="2"/><path d="M5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"/></svg>
  ${B("复制邮箱","Copy email")}
 </button>
 <span class="mail-status" role="status"></span>
</div>
<p>${B("请将个人简历和代表性论文（如有）合并为一份 PDF，学生申请请附成绩单。","Email your CV and selected papers, if available, in one PDF. Student applicants should include transcripts.")}</p>
<p><strong>${B("邮件主题","Subject")}</strong> ${B("申请类别-姓名（访问学生请加注在读院校）","Position or program – Name. Visiting students should also include their university.")}</p>
</div></section>`}

export function render(page,preview=false){
const nav=pages.map(([id,z,e])=>`<a data-id="${id}" href="@${id}" ${id===page?'aria-current="page"':''}>${B(z,e)}</a>`).join('')
const body=pages.filter(([id])=>preview||page===id).map(([id,z,e])=>`<div data-page="${id}" data-zh="${z}" data-en="${e}" ${page===id?'':'hidden'}>${id==='home'||id==='join'?'':'<div class="title"><em>LU LAB　 /　 '+e.toUpperCase()+'</em><h1>'+B(z,e)+'</h1></div>'}${blocks[id]}</div>`).join('')
const mark=read('public/mark.svg')
const html=`<!doctype html><html lang="zh"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${pages.find(r=>r[0]===page)[1]} · 卢刚课题组 | Lu Lab</title><meta name="description" content="深圳理工大学生物医学工程学院卢刚课题组，研究动态超分子软物质、生物界面与功能分离膜。"><link rel="icon" href="data:image/svg+xml,${encodeURIComponent(mark)}"><style>${read('src/style.css')}${['home','news'].includes(page)||preview?read('src/news.css'):''}${page==='home'||preview?read('src/carousel.css'):''}${page==='publications'||preview?read('src/publications.css'):''}${page==='pi'||preview?`
.profile img{height:auto}
.bio h2{margin:6px 0 10px}
.bio p{margin:10px 0}
.pi-name>div{color:#56566f}
.pi-email,.paper strong{color:#52328a}
@media(max-width:760px){
.profile{display:grid;grid-template-columns:min(29vw,130px) 1fr;gap:0 16px}
.profile img{width:100%;margin:0}.bio{display:contents}.bio p,.pi-email{grid-column:1/-1}
.bio p{margin:16px 0 0}.pi-email{margin-top:12px}
.pi-divider{display:none}.pi-faculty{display:block}.pi-name strong{display:block;text-wrap:balance}.pi-name{line-height:1.55;font-size:14px}.pi-name em{display:none}.pi-name h2{font-size:26px;margin:0 0 6px}.pi-name>div{margin-top:6px}
}
`:''}${page==='join'||preview?read('src/join.css'):''}${page==='home'||preview?read('src/home.css'):''}${page==='team'||preview?read('src/team.css'):''}${read('src/footer.css')}${page==='home'&&!preview?read('src/views.css'):''}</style></head>
<body><header><a class="brand" href="@home">${mark}Lu Lab<small>${B('深圳理工大学<br>生物医学工程学院','SUAT<br>Biomedical Engineering')}</small></a><nav id="nav">${nav}</nav><button id="lang">${B('EN','中文')}</button><button id="menu" aria-controls="nav" aria-label="菜单 Menu" aria-expanded="false">☰</button></header>
${body}
${page!=='home'||preview?`<div class="campus-edge" aria-hidden="true"><img src="news/campus.webp" alt="" loading="lazy">${membraneWave}</div>`:''}
<footer class="lab-footer">
 <div class="footer-brand">${read('public/mark.svg')}Lu Lab</div>
 <div class="footer-identity">
  <strong>${B('仿生界面与膜工程课题组','Biomimetic Interfaces and Membrane Engineering Group')}</strong>
  <div>${B('Biomimetic Interfaces and Membrane Engineering Group','仿生界面与膜工程课题组')}</div>
 </div>
 <div class="footer-contact">
  <a href="https://suat-sz.edu.cn/swyxgcxy/">${B('深圳理工大学 · 生物医学工程学院','Faculty of Biomedical Engineering · SUAT')} ↗</a>
  <span>lugang@suat-sz.edu.cn</span>
  <a href="${page==='pi'?'@join':profile}">${B('联系课题组','Contact Lu Lab')} ↗</a>
 </div>
 ${page==='home'&&!preview?`
 <details class="home-views" hidden>
  <summary>
   <svg viewBox="0 0 40 24" width="38" height="23" fill="none" aria-hidden="true">
    <path d="M1 11 Q10 4 20 11 T39 11 M1 16 Q10 9 20 16 T39 16" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>
    <g fill="currentColor"><circle cx="10" cy="3" r="2"/><circle cx="30" cy="21" r="2"/><circle class="pore" cx="20" cy="5" r="2.4"/></g>
   </svg>
   ${B('首页累计浏览','Homepage views')} <strong></strong>${B('次','')}
   <span class="view-arrow" aria-hidden="true"></span>
  </summary>
  <div class="views-report">
   <div class="views-title">${B('近 7 天浏览量','Views over the last 7 days')}<small>${B('北京时间','UTC+8')}</small></div>
   <ol></ol>
   <div class="views-since">${B('统计始于','Counting since')} <time></time></div>
  </div>
 </details>`:''}
</footer>
${['home','news'].includes(page)||preview?newsViewer:''}
<script>${read('src/app.js')}
${page==='join'||preview?read('src/join.js'):''}
${['home','news'].includes(page)||preview?read('src/news.js'):''}
${page==='home'||preview?read('src/carousel.js'):''}
if(document.querySelector('canvas')){${read('src/motion.js')}}
${page==='home'&&!preview?read('src/views.js'):''}</script></body></html>`
return html.replace(/href="@([a-z]+)"/g,(_,id)=>'href="'+(preview?'#'+id:id==='home'?'/':'/'+id+'/')+'"').replace(/src="([^"]+)"/g,(_,file)=>'src="'+(preview?'data:image/'+(file.endsWith('webp')?'webp':file.endsWith('png')?'png':'jpeg')+';base64,'+fs.readFileSync('public/'+file).toString('base64'):'/'+file)+'"')
}
