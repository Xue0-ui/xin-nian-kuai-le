// Run locally with the source folder outside the repository. The passphrase is read from stdin.
import fs from 'node:fs'
import path from 'node:path'
import {readStory} from '../src/road/story.js'
import {cipherParams, imageKey, phraseKey, unlock} from '../src/album-lock.js'
import {createInterface} from 'node:readline'

async function readSecret(){
  const reader=createInterface({input:process.stdin,terminal:false})
  process.stderr.write('Waiting for album phrase on stdin.\n')
  for await(const line of reader){reader.close();process.stdin.pause();return line.trim()}
  throw Error('Missing phrase')
}
const source=process.argv[2]
if(!source)throw Error('Specify the local source project folder')
const base=path.join(source,'星河版','assets')
const readJSON=p=>JSON.parse(fs.readFileSync(path.join(base,p),'utf8'))
const story=readStory(readJSON('story.json'))
story.track='Auld Lang Syne  ·  Music Box'
delete story.music
const input=readJSON('album.json')
const paths=new Map()
function indexFile(file) {
  const id=String(paths.size+1).padStart(3,'0')+'.bin'
  paths.set(id,file)
  return id
}
for(const event of story.events)event.photo=indexFile(path.join(base,event.photo))
const album=input.map(({file,w,h})=>({src:indexFile(path.join(source,'照片',file)),w,h}))
if(story.events.length!==6 || album.length!==66)throw Error('Unexpected manifest size')

// Remove comment and application metadata before the first scan. Keep ICC, JFIF,
// Adobe color markers, quantization/Huffman tables, and every entropy-coded byte.
function cleanJpeg(file){
  const b=fs.readFileSync(file)
  if(b.readUInt16BE(0)!==0xffd8)throw Error('Expected JPEG')
  let pos=2
  const out=[b.subarray(0,2)]
  while(pos<b.length){
    const start=pos
    if(b[pos++]!==0xff)throw Error('Invalid JPEG')
    while(b[pos]===0xff)pos++
    const marker=b[pos++]
    if(marker===0xda){
      out.push(b.subarray(start))
      return Buffer.concat(out)
    }
    const size=b.readUInt16BE(pos)
    if(size<2 || pos+size>b.length)throw Error('Invalid segment')
    pos+=size
    if(marker!==0xfe && (!(marker>=0xe0 && marker<=0xef) || [0xe0,0xe2,0xee].includes(marker)))
      out.push(b.subarray(start,pos))
  }
  throw Error('Missing JPEG scan')
}

const dir='docs/memories/'
const phrase=await readSecret()
if(!phrase)throw Error('A nonempty phrase is required')
const rand=n=>crypto.getRandomValues(new Uint8Array(n))
async function seal(key,name,bytes){
  const iv=rand(12)
  return Buffer.concat([iv,Buffer.from(await crypto.subtle.encrypt(cipherParams(name,iv),key,bytes))])
}
const remote=process.argv[3]
if(!remote){
  const rawKey=rand(32),key=await imageKey(rawKey),salt=rand(16)
  fs.mkdirSync(dir,{recursive:true})
  for(const [name,file] of paths)fs.writeFileSync(dir+name,await seal(key,name,cleanJpeg(file)))
  const header=Buffer.concat([rawKey,Buffer.from(JSON.stringify({story,album}))])
  const payload=await seal(await phraseKey(phrase,salt),'index',header)
  fs.writeFileSync(dir+'index.bin',Buffer.concat([salt,payload]))
}

async function load(name){
  if(!remote)return fs.readFileSync(dir+name)
  for(let i=0;i<3;i++){
    try{
      const res=await fetch(new URL('memories/'+name,remote),{signal:AbortSignal.timeout(30000)})
      if(res.ok)return new Uint8Array(await res.arrayBuffer())
    }catch{}
  }
  throw Error('Fetch failed: '+name)
}
const header=await load('index.bin')
const vault=await unlock(header,phrase)
if(JSON.stringify(vault.manifest)!==JSON.stringify({story,album}))throw Error('Metadata mismatch')
const pending=[...paths.entries()]
let count=0, bytes=0
async function check(){
  while(pending.length){
    const [name,file]=pending.pop()
    const clear=Buffer.from(await vault.open(name,await load(name)))
    if(!cleanJpeg(file).equals(clear))throw Error('Photo mismatch '+name)
    bytes+=clear.length
    count++
  }
}
await Promise.all(Array.from({length:5},check))
console.log(remote?'Online verification':'Local verification',{count,bytes,manifest:true})
