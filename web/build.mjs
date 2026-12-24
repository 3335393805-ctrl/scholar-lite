import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
const out=fileURLToPath(new URL('./site/',import.meta.url))
process.chdir(fileURLToPath(new URL('../lulab/',import.meta.url)))
const {pages,render}=await import('../lulab/src/site.mjs')
fs.cpSync('public',out,{recursive:true})
// Permit only the scripts emitted by the Lu Lab renderer, including on legacy URLs.
const scripts = new Set()
for(const [id] of pages){
  const html=render(id)
  if(!html.includes('Lu Lab')||!html.includes('</html>')||html.includes('Scholar-Lite Lab'))throw Error(id)
  if(id==='team'){
    const roster=JSON.parse(fs.readFileSync('team.json','utf8'))
    for(const {photo} of roster){
      if(!photo || !html.includes('src="/'+photo+'"')) throw Error('Missing portrait on team page: '+photo)
      const file=fs.statSync(out+photo,{throwIfNoEntry:false})
      if(!file?.isFile() || !file.size) throw Error('Missing published portrait: '+photo)
    }
    console.log('Team portraits verified: '+roster.length)
  }
  for(const base of ['', 'lu-lab/']){
    const folder=out+base+(id==='home'?'':id+'/')
    fs.mkdirSync(folder,{recursive:true})
    const page=base?html.replaceAll('href="/','href="/lu-lab/'):html
    for(const [,source] of page.matchAll(/<script>([\s\S]*?)<\/script>/g)){
      const hash=createHash('sha256').update(source.replace(/\r\n?/g,'\n')).digest('base64')
      scripts.add("'sha256-"+hash+"'")
    }
    fs.writeFileSync(folder+'index.html',page)
  }
  console.log('Published file: '+id)
}
if(!scripts.size)throw Error('No application scripts found')
fs.writeFileSync(out+'_headers',`/*
  Cache-Control: no-cache, must-revalidate
  Content-Security-Policy: script-src ${[...scripts].join(' ')}
`)
if(!pages.some(([id])=>id==='gallery')){
  fs.writeFileSync(out+'_redirects','/gallery/ /news/ 302!\n/lu-lab/gallery/ /lu-lab/news/ 302!\n')
}
