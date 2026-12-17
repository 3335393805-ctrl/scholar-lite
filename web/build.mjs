import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
const out=fileURLToPath(new URL('./site/',import.meta.url))
process.chdir(fileURLToPath(new URL('../lulab/',import.meta.url)))
const {pages,render}=await import('../lulab/src/site.mjs')
fs.cpSync('public',out,{recursive:true})
for(const [id] of pages){
  const html=render(id)
  if(!html.includes('Lu Lab')||!html.includes('</html>')||html.includes('Scholar-Lite Lab'))throw Error(id)
  for(const base of ['', 'lu-lab/']){
    const folder=out+base+(id==='home'?'':id+'/')
    fs.mkdirSync(folder,{recursive:true})
    const page=base?html.replaceAll('href="/','href="/lu-lab/'):html
    fs.writeFileSync(folder+'index.html',page)
  }
  console.log('Published file: '+id)
}
fs.writeFileSync(out+'_headers','/*\n  Cache-Control: no-cache, must-revalidate\n')
