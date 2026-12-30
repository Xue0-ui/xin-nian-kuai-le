import { galaxyEffects } from './galaxy-sfx.js'

// Keep both chapters on one audio clock. Visual events own the cuts so a slow
// frame or a paused animation can't make the hourglass sound early.
const db = value => 10 ** (value / 20)
const albumTrim = db(-3)
export const mix={road:.255, sky:.194*albumTrim, show:.146*albumTrim, effects:.275, effectsOutput:db(8), fireworksOutput:db(5), master:.78}
// Cue trims before compression. Keep the music and wind independent of button feedback.
const accents={
  spark:db(2), flip:db(2), explode:db(1.5), gather:db(1.5),
  impact:db(2.75), chime:db(2.75), launch:db(1.5), burst:db(1.5)
}
const yearTrims={road:db(1.5), sky:db(3)}
const duckLevel=db(-3)
const holdTime={tap:.18, spark:.22, flip:.28, explode:.40, gather:.36}

export function nightAir(button, audio) {
  let ctx, master, background, wind, score, playCue, playFirework, source
  let holdUntil=0
  let muted=false, started=false, ended=false, phase='road'
  const tracks=new Map()
  const raw=Object.entries(audio)
  function label(){
    const action=muted?'打开音乐与音效':'关闭音乐与音效'
    button.setAttribute('aria-pressed',String(muted))
    button.setAttribute('aria-label',action)
    button.title=action+' · 友谊地久天长 (M)'
  }
  function fade(node,value,seconds){
    const p=node.gain, now=ctx.currentTime
    if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(now)
    else {
      const from=p.value
      p.cancelScheduledValues(now)
      p.setValueAtTime(from,now)
    }
    p.linearRampToValueAtTime(value,now+seconds)
  }
  function level(){
    if(ctx)fade(master,!started||muted||document.hidden||ended?0:mix.master,.09)
  }
  // Duck only on intentional actions. Ambient sparks, automatic year ticks and
  // individual shells never retrigger it. Keep scene fades on separate gains.
  function feedback(kind='tap',detail){
    if(!audible())return
    const now=ctx.currentTime
    holdUntil=Math.max(holdUntil,now+(detail?.delay ?? 0)+(holdTime[kind] ?? .2))
    fade(background,duckLevel,.018)
    background.gain.setValueAtTime(duckLevel,holdUntil)
    background.gain.linearRampToValueAtTime(1,holdUntil+.52)
    sound(kind,detail)
  }
  function audible(){
    return ctx && started && !muted && !document.hidden && !ended && phase!=='crossing'
  }
  function sound(kind,detail){
    if(!audible())return
    const firework=kind==='burst'||kind==='launch'||kind==='chime'
    if(phase==='road' && firework)return
    const play=firework ? playFirework : playCue
    const trim=kind==='digit' ? (phase==='road' ? yearTrims.road : yearTrims.sky) : accents[kind]
    if(trim)play(kind,{...detail, level:(detail?.level ?? 1)*trim})
    else play(kind,detail)
  }
  function stopSong(seconds){
    if(!source)return
    fade(score,0,seconds)
    source.stop(ctx.currentTime+seconds+.01)
    source=null
  }
  function startSong(){
    const buffer=tracks.get('Auld-Lang-Syne')
    if(!started || !buffer || source || ended || !['sky','show','road'].includes(phase))return
    score=ctx.createGain()
    score.gain.value=0
    score.connect(background)
    // The second pass has a lower, softer doubling. Enter on its pickup.
    const front=phase==='road'
    const filter=ctx.createBiquadFilter()
    filter.type='lowpass'
    filter.Q.value=-3
    filter.frequency.value=front?9200:5200
    filter.connect(score)
    source=ctx.createBufferSource()
    source.buffer=buffer
    source.loop=true
    source.connect(filter)
    source.start(ctx.currentTime,front?0:buffer.duration/2)
    fade(score,mix[phase],front?2.5:2.15)
  }
  function scene(next,reduced=false){
    if(phase===next || ended)return
    phase=next
    if(!ctx)return
    if(next==='crossing'){
      // Fade to near silence before the visual pulse. Use a shorter envelope
      // when reduced motion moves the waist pulse to ~0.31 s.
      const duration=reduced ? .20 : .88
      fade(wind,0,duration)
      stopSong(duration)
    }else if(next==='waist'){
      sound('impact')
    }else if(next==='road'){
      fade(wind,.014,1.1)
      if(source)stopSong(.4)
      // The sky and the road use separate voices on return. Avoid restarting
      // the score at full volume if the viewer reverses in the middle of a cut.
      startSong()
    }else if(next==='sky'||next==='show'){
      fade(wind,0,.35)
      if(source)fade(score,mix[next],.8)
      else startSong()
    }
  }
  function init(){
    ctx=new AudioContext()
    const gain=(volume,destination)=>{
      const node=ctx.createGain()
      node.gain.value=volume
      node.connect(destination)
      return node
    }
    master=gain(0,ctx.destination)
    background=gain(1,master)
    // Independent output trims keep a loud shell from suppressing a click.
    function effectsBus(output){
      const comp=ctx.createDynamicsCompressor()
      comp.threshold.value=-18
      comp.knee.value=10
      comp.ratio.value=5
      comp.attack.value=.004
      comp.release.value=.2
      comp.connect(gain(output,master))
      return galaxyEffects(ctx,gain(mix.effects,comp),tracks)
    }
    playCue=effectsBus(mix.effectsOutput)
    playFirework=effectsBus(mix.fireworksOutput)
    const air=ctx.createBufferSource(), filter=ctx.createBiquadFilter()
    air.buffer=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate)
    const data=air.buffer.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
    air.loop=true
    filter.type='lowpass'
    filter.frequency.value=560
    wind=gain(0,background)
    air.connect(filter).connect(wind)
    air.start()
    for(const [name,buffer] of raw){
      buffer.then(data=>ctx.decodeAudioData(data)).then(decoded=>{
        tracks.set(name,decoded)
        if(name==='Auld-Lang-Syne')startSong()
      }).catch(error=>console.warn('音频解码失败',name,error.name))
    }
    raw.length=0
  }
  // Prepare the graph and decode the mix behind the loading screen. The
  // opening click still owns both the first audible sample and the fade-in.
  function prepare(){
    if(ctx || !window.AudioContext)return
    try{init()}catch(error){console.warn('无法预加载音频',error.name)}
  }
  function start(){
    started=true
    if(muted || ended || !window.AudioContext)return
    try{
      if(!ctx)init()
      ctx.resume().catch(()=>{})
      if(phase==='road')fade(wind,.014,1.7)
      startSong()
      level()
    }catch(error){console.warn('无法启动音频',error.name)}
  }
  function toggle(){
    muted=!muted
    label()
    if(!muted && started){start();sound('tap',{delay:.065})}
    else level()
  }
  label()
  button.onclick=toggle
  document.addEventListener('visibilitychange',level)
  addEventListener('keydown',event=>{
    if(event.key.toLowerCase()==='m' && !event.repeat && !event.ctrlKey && !event.metaKey && !event.altKey)toggle()
  })
  return {
    prepare,start,scene,sound,feedback,firework:sound,
    swell(factor,seconds){
      if(!ctx || phase!=='road' || !source)return
      fade(score,mix.road*Math.min(1.18,factor),seconds)
      fade(wind,.014*factor,.2)
    },
    fadeOut(seconds){
      ended=true
      if(ctx)fade(master,0,seconds)
    }
  }
}

