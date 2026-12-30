// Auld Lang Syne, J. Elouis, First volume of a selection of favorite Scots songs
// (1806), page 3. See Elouis-1806.pdf. Melody and selected notes
// of the printed keyboard part. One time unit is a sixteenth, 2/4 in F major.
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const C=60,D=62,E=64,F=65,G=67,A=69,c=72,d=74,f=77
const tune = [
  [[C,2]],
  [[F,3],[F,1],[F,2],[A,2]],
  [[G,3],[F,1],[G,2],[0,1],[A,1]],
  [[F,1],[F,3],[A,2],[c,2]],
  [[d,6],[f,2]],
  [[c,3],[A,1],[A,2],[F,2]],
  [[A,.38],[G,2.62],[F,1],[G,2],[0,1],[A,1]],
  [[F,3],[D,1],[D,2],[C,2]],
  [[F,6],[c,2]],
  [[c,1],[A,3],[A,1],[F,3]],
  [[A,.38],[G,2.62],[F,1],[G,2],[0,1],[A,1]],
  [[c,1],[A,3],[A,3],[c,1]],
  [[d,5],[0,2],[f,1]],
  [[c,2],[A,2],[A,2],[F,2]],
  [[A,.38],[G,2.62],[F,1],[G,2],[0,1],[A,1]],
  [[F,1],[D,3],[D,3],[C,1]],
  [[F,6]]
]
// Bass and inner voices of the same edition, lifted for the range of the comb.
const parts = [
  [],
  [[0,53,57],[2,41],[4,53,57],[6,41]],
  [[0,53,58],[2,41],[4,53,58],[6,41]],
  [[0,53,57],[2,41],[4,53,60],[6,41]],
  [[0,46,62],[2,53],[3,58],[4,62]],
  [[0,53,57],[4,60],[6,57]],
  [[0,48,52,55]],
  [[0,41],[2,53],[3,58,62],[4,41,53],[6,53]],
  [[0,41,57]],
  [[2,53,57],[6,57,60]],
  [[0,55,60]],
  [[0,53,57],[4,41,57],[6,53]],
  [[0,46,62],[2,53],[3,58],[4,62]],
  [[0,53,57],[4,60],[6,57]],
  [[0,48,52,55]],
  [[0,41],[1,53,57],[2,53],[4,41],[5,53,57],[6,53]],
  [[0,41,57]]
]
export const rate = 32000
export const unit = 60/66/4
export const cycle = 128*unit

export function renderBox() {
  const frames = Math.round(cycle*rate)*2
  const left = new Float32Array(frames), right = new Float32Array(frames)
  const cache = new Map()
  function tine(key) {
    if (cache.has(key)) return cache.get(key)
    const hz = 440 * 2**((key-69)/12)
    const wave = new Float32Array(Math.ceil(3.4*rate))
    // Fundamental, coupled tine, two short metallic overtones and a wooden attack.
    for (const [ratio,amplitude,decay] of [[1,.77,.51],[1.0027,.22,.39],[2.004,.122,.185],[3.01,.057,.105],[5.41,.068,.048],[8.83,.033,.014]]) {
      if(hz*ratio > rate*.46) continue
      const step = 2*Math.PI*hz*ratio/rate
      const loss = Math.exp(-1/(rate*decay*Math.min(1.4,(660/hz)**.36)))
      let amp=amplitude
      for(let i=0;i<wave.length && amp>1e-6;i++,amp*=loss){
        const attack = Math.min(1,i/(rate*.004))
        wave[i]+=amp*attack*attack*(3-2*attack)*Math.sin(step*i)
      }
    }
    cache.set(key,wave)
    return wave
  }
  function pluck(t,key,gain){
    const note=tine(key)
    const pan=.28*Math.sin(key*1.77)
    const start=Math.round((t*unit+.045)*rate)
    const l=gain*Math.sqrt((1-pan)*.5), r=gain*Math.sqrt((1+pan)*.5)
    for(let j=0;j<note.length;j++){
      const k=(start+j)%frames
      left[k]+=note[j]*l
      right[k]+=note[j]*r
    }
  }
  for(let pass=0;pass<2;pass++){
    let cursor=pass*128
    for(let i=0;i<tune.length;i++){
      const start=cursor
      for(const [pitch,length] of tune[i]){
        if(pitch){
          const accent = length<.5 ? .49 : length<=1 ? .76 : cursor===start ? 1.04 : .93
          pluck(cursor,pitch+12,accent*.83)
          if(pass && length>=2) pluck(cursor+.038,pitch,.21*accent)
        }
        cursor+=length
      }
      for(const [beat,...pitches] of parts[i]){
        for(const [j,key] of pitches.entries()){
          if(!pass && beat%2)continue
          pluck(start+beat+.066*j,key+12,(pass ? .32 : .245)*(j ? .68 : 1))
        }
      }
    }
    if(cursor!==(pass+1)*128)throw Error('Check the pickup and closing bar')
  }
  // A circular stereo room tail runs over the join. No extra beat at the repeat.
  const dryL=left.slice(),dryR=right.slice()
  for(const [time,mix] of [[.043,.122],[.079,.084],[.141,.065],[.227,.070],[.344,.054],[.453,.048],[.687,.030],[.916,.020],[1.351,.012]]){
    const delay=Math.round(time*rate)
    for(let i=0;i<frames;i++){
      const k=(i+delay)%frames
      left[k]+=mix*dryR[i]
      right[(k+241)%frames]+=mix*dryL[i]
    }
  }
  let peak=0
  for(let i=0;i<frames;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]))
  const wav=Buffer.alloc(44+frames*4)
  wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8)
  wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(2,22)
  wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*4,28);wav.writeUInt16LE(4,32);wav.writeUInt16LE(16,34)
  wav.write('data',36);wav.writeUInt32LE(frames*4,40)
  const volume=23900/peak
  for(let i=0;i<frames;i++){
    wav.writeInt16LE(Math.round(left[i]*volume),44+4*i)
    wav.writeInt16LE(Math.round(right[i]*volume),46+4*i)
  }
  return wav
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  fs.writeFileSync(new URL('../docs/sound/Auld-Lang-Syne.wav',import.meta.url),renderBox())
}
