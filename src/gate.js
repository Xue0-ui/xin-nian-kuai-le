import {unlock} from './album-lock.js'
import {fetchFile} from './road/fetch.js'
const $=id=>document.getElementById(id)
const gate=$('gate'), input=$('phrase'), reply=$('reply'), submit=$('enter')
const canvas=$('firmament'), ctx=canvas.getContext('2d')
function draw(){
  const width=gate.clientWidth,height=gate.clientHeight
  const dpr=Math.min(window.devicePixelRatio||1,2)
  canvas.width=width*dpr
  canvas.height=height*dpr
  ctx.scale(dpr,dpr)
  let seed=2027
  const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  const bell=()=>rand()+rand()+rand()-1.5
  function dot(x,y,r,c){
    const glow=ctx.createRadialGradient(x,y,0,x,y,r)
    glow.addColorStop(0,c);glow.addColorStop(1,'transparent')
    ctx.fillStyle=glow
    ctx.fillRect(x-r,y-r,r*2,r*2)
  }
  ctx.globalCompositeOperation='lighter'
  for(let i=0;i<240;i++){
    const x=rand()*width, y=height*(.95-.94*x/width+.34*bell()+.10*Math.sin(x*.006))
    const r=height*(.03+.21*rand())
    dot(x,y,r,'rgba(75,108,178,.018)')
  }
  for(let i=0;i<Math.max(800,width*height/430);i++){
    const x=rand()*width,y=rand()*height, a=rand()**4, r=.24+a*.78
    const warm=rand()<.26
    const damp=Math.abs(x-width/2)<200 && Math.abs(y-height/2)<185 ? .3:1
    ctx.globalAlpha=(.20+rand()*.6)*damp
    if(a>.86)dot(x,y,r*6,warm?'#ffe2b459':'#bdd9ff69')
    ctx.fillStyle=warm?'#ffe3b9':'#dae6ff'
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
  }
}
draw()
window.addEventListener('resize',draw)
const sounds=['Auld-Lang-Syne.wav','lift1.mp3','lift2.mp3','lift3.mp3','burst1.mp3','burst2.mp3','burst-sm-1.mp3','burst-sm-2.mp3','crackle1.mp3','crackle-sm-1.mp3']
function makeAssets({manifest,open}){
  const cache=new Map()
  const picture=name=>{
    if(!cache.has(name)){
      const request=fetchFile('./memories/'+name).then(bytes=>open(name,bytes))
        .then(data=>URL.createObjectURL(new Blob([data],{type:'image/jpeg'})))
        .catch(error=>{cache.delete(name);throw error})
      cache.set(name,request)
    }
    return cache.get(name)
  }
  const audio=Object.fromEntries(sounds.map(file=>[
    file.split('.')[0],fetchFile('./sound/'+file).then(x=>x.buffer).catch(()=>null)
  ]))
  return {...manifest,picture,audio,horse:'./assets/horse.glb',numbers:'./assets/numerals.woff2'}
}
let header
$('keyhole').addEventListener('submit',async event=>{
  event.preventDefault()
  if(submit.disabled || !input.value.trim()){input.focus();return}
  if(!window.crypto?.subtle){reply.textContent='请使用系统浏览器打开安全链接';return}
  submit.disabled=true
  input.readOnly=true
  reply.textContent='正在点亮星河…'
  let unlocked
  try{
    header??=await fetchFile('./memories/index.bin')
    unlocked=await unlock(header,input.value)
  }catch(error){
    reply.textContent=error.name==='OperationError'?'暗号没对上，再试一次吧':'网络有点慢，请重新试一次'
    submit.disabled=false
    input.readOnly=false
    input.focus()
    input.select()
    return
  }
  input.value=''
  input.blur()
  window.ASSETS=makeAssets(unlocked)
  window.removeEventListener('resize',draw)
  window.runOpening()
  document.body.classList.remove('locked')
  gate.classList.add('depart')
  setTimeout(()=>gate.remove(),700)
  try{await import('./app.js')}catch{window.openingFailed('net')}
})
input.addEventListener('input',()=>{reply.textContent=''})
