import fs from 'node:fs'
import {build} from 'esbuild'
const read=file=>fs.readFileSync('src/'+file,'utf8')
const output='docs/'
fs.mkdirSync(output,{recursive:true})
const options={bundle:true,minify:true,legalComments:'inline',target:'es2022',format:'esm'}
await build({...options,entryPoints:['src/road/main.js'],outfile:output+'app.js'})
await build({...options,entryPoints:['src/gate.js'],external:['./app.js'],outfile:output+'gate.js'})
const html=read('page.html').replace('<!-- STYLES -->',()=>'<style>'+read('layout.css')+'\n'+read('gate.css')+'</style>')
  .replace('<!-- GATE -->',()=>read('gate.html'))
fs.writeFileSync(output+'index.html',html)
fs.writeFileSync(output+'.nojekyll','')
console.log('新年快乐 · GitHub Pages build ready')
