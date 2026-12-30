// Adapted from zwxll (Vvxxx1223), Galaxy New Year, src/audio/SoundEngine.js
// https://github.com/zwxll/galaxy-new-year/tree/d6f19e6c6f85194862f05cbb018043138417c53e
// Retain the original two-oscillator interface bells and impact, with quieter
// levels for the album. The film supplies its own score and one shared clock.
const groups = {
  flip:    [[1046.5,1318.5], .07, .27, .065],
  explode: [[659.3,783.99,1046.5,1318.5,2093], .055, .42, .078],
  gather:  [[1568,1318.5,1046.5,659.3], .06, .38, .077],
  chime:   [[784,1046.5,1318.5,1568], .055, .35, .075]
}
const pitch = [0,783.99,659.25,523.25,440,392]
const points = [1046.5,1174.66,1318.51,1567.98,1760]

export function galaxyEffects(ctx, out, samples) {
  let spark = 0
  const last = {launch:-2,burst:-2,spark:-2,flip:-2,tap:-2}
  const panOut=(node,pan)=>{
    if(!pan || !ctx.createStereoPanner){node.connect(out);return}
    const stereo=ctx.createStereoPanner()
    stereo.pan.value=Math.max(-.85,Math.min(.85,pan))
    node.connect(stereo).connect(out)
  }
  function bell(hz,duration,volume,delay=0,pan=0) {
    const t=ctx.currentTime+delay, env=ctx.createGain()
    env.gain.setValueAtTime(.0001,t)
    env.gain.linearRampToValueAtTime(volume,t+.008)
    env.gain.exponentialRampToValueAtTime(.0001,t+duration)
    panOut(env,pan)
    for(const multiple of [1,2]){
      const osc=ctx.createOscillator()
      osc.type=multiple===1?'sine':'triangle'
      osc.frequency.setValueAtTime(hz*multiple,t)
      if(multiple===1)osc.connect(env)
      else {
        const overtone=ctx.createGain()
        overtone.gain.value=.24
        osc.connect(overtone).connect(env)
      }
      osc.start(t)
      osc.stop(t+duration+.02)
    }
  }
  function impact(level){
    const t=ctx.currentTime, osc=ctx.createOscillator(), env=ctx.createGain()
    osc.type='sine'
    osc.frequency.setValueAtTime(165,t)
    osc.frequency.exponentialRampToValueAtTime(42,t+.55)
    env.gain.setValueAtTime(.0001,t)
    env.gain.linearRampToValueAtTime(.168*level,t+.02)
    env.gain.exponentialRampToValueAtTime(.0001,t+.62)
    osc.connect(env).connect(out)
    osc.start(t)
    osc.stop(t+.66)
    const overtones=[523.25,659.25,783.99,987.77,1174.66]
    overtones.forEach((f,i)=>bell(f,.85,.077*level,i*.045,(i-2)*.22))
  }
  function sample(name,pan,volume,min,max,delay=0){
    const buffer=samples.get(name)
    if(!buffer)return
    const source=ctx.createBufferSource(), gain=ctx.createGain()
    source.buffer=buffer
    source.playbackRate.value=min+Math.random()*(max-min)
    gain.gain.value=volume
    source.connect(gain)
    panOut(gain,pan)
    source.start(ctx.currentTime+delay)
  }
  function firework(kind,pan,big,level){
    if(kind==='launch'){
      sample('lift'+(1+Math.floor(Math.random()*3)),pan,(big ? .12:.09)*level,.90,1.12)
      return
    }
    sample((big?'burst':'burst-sm-')+(Math.random()<.5?1:2),pan,(big ? .17:.12)*level,.88,1.1)
    if(big || Math.random()<.65){
      sample(big?'crackle1':'crackle-sm-1',pan+(Math.random()-.5)*.35,(big ? .083:.055)*level,.92,1.08,.14+Math.random()*.12)
    }
  }
  return (kind,{pan=0,big=false,step=0,level=1,delay=0}={})=>{
    const t=ctx.currentTime
    if(Object.hasOwn(last,kind)){
      if(t-last[kind] < (kind==='launch' ? .18:kind==='burst' ? .12:.08))return
      last[kind]=t
    }
    if(kind==='tap')bell(783.99,.22,.065*level,delay,pan)
    else if(kind==='impact')impact(level)
    else if(kind==='spark')bell(points[spark++%points.length],.28,.065*level,0,pan)
    else if(kind==='digit' && pitch[step]){
      bell(pitch[step],.45,.12*level)
      bell(pitch[step]*2,.30,.052*level,.02)
    }else if(kind==='digit' && step===0){
      [523.25,659.25,1046.5].forEach((f,i)=>bell(f,.95,.085*level,i*.04,(i-1)*.25))
    }else if(Object.hasOwn(groups,kind)){
      const [freqs,spacing,length,volume]=groups[kind]
      freqs.forEach((f,i)=>bell(f,kind==='flip' ? .24+i*.06:length,volume*level,i*spacing,pan))
    }else if(kind==='launch'||kind==='burst')firework(kind,pan,big,level)
  }
}
