import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
const out=fileURLToPath(new URL('./site/',import.meta.url))
process.chdir(fileURLToPath(new URL('../lulab/',import.meta.url)))
const {pages,render}=await import('../lulab/src/site.mjs')
fs.cpSync('public',out,{recursive:true})
for(const [id] of pages){
  const folder=out+(id==='home'?'':id+'/')
  fs.mkdirSync(folder,{recursive:true})
  const html=render(id)
  if(!html.includes('Lu Lab')||!html.includes('</html>'))throw Error(id)
  fs.writeFileSync(folder+'index.html',html)
  console.log('Published file: '+id)
}
