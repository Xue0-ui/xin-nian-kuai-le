// A light two-beat trot. All distances are in unscaled model space.
// Bake once to a clip so the original mixer can still blend into the tunnel leap.
import { AnimationClip, QuaternionKeyframeTrack, VectorKeyframeTrack } from 'three'

export const PERIOD = 2/3, SPEED = 2.79
const {PI, sin, cos, atan2, acos, hypot, min, max, sqrt} = Math
const TAU = 2*PI, CONTACT=.276, FLOOR=.125
const safeAcos = n => acos(min(1,max(-1,n)))

export function trotClip(skeleton) {
  const joint = name => skeleton.bones.find(b=>b.name===name)
  const tracks=new Map(), times=[]
  const append = (key,x,y,z,w) => {
    if(!tracks.has(key)) tracks.set(key,[])
    const values=tracks.get(key)
    values.push(x,y,z)
    if(w!==undefined) values.push(w)
  }
  const tilt=(name,a)=>append(name+'.quaternion',sin(a/2),0,0,cos(a/2))
  const legs=[]
  for(const kind of ['fore','hind']) for(const side of ['l','r']) {
    const fore=kind==='fore', names=[1,2,3,4].map(i=>kind+i+'_'+side)
    const joints=names.map(joint)
    const lengths=joints.slice(1).map(b=>hypot(b.position.y,b.position.z))
    const angles=joints.slice(1).map(b=>atan2(-b.position.y,-b.position.z))
    const shoulder=joints[0].position
    legs.push({names,fore,lengths,angles,shoulder,phase: (fore===(side==='l') ? 0 : .5) + (fore ? 0 : .017)})
  }

  // In swing the hoof rolls off, folds, and reaches ahead. Its velocity at
  // either end is the ground speed, so a planted hoof never skates on the road.
  function poseLeg(leg,t,rootY) {
    const {names,fore,lengths:[a,b,c],angles,shoulder,phase}=leg
    const p=(t+1-phase)%1, flight=max(0,(p-CONTACT)/(1-CONTACT))
    const lift=sin(PI*flight)**2
    const ramp=.16
    const ease=u=>.5*(u-ramp/PI*sin(PI*u/ramp))/(1-ramp)
    const recovery=flight<ramp ? ease(flight) : flight>1-ramp ? 1-ease(1-flight) : (flight-ramp*.5)/(1-ramp)
    const advance=SPEED*PERIOD*(CONTACT/2-p+recovery)
    const floorY=FLOOR+lift*(fore ? .171 : .141)*(1+.14*sin(TAU*flight))
    const shoulderTravel=(fore ? .32 : .24)*advance + (fore ? .025 : -.025)
    append(names[0]+'.position',shoulder.x,shoulder.y-shoulderTravel,shoulder.z)
    // Solve elbow, carpus and fetlock in the sagittal plane. The hock points
    // backwards, in the opposite direction to the front carpus.
    const down=rootY+(fore ? -.020 : .02)-floorY
    const forward=(fore ? .037 : -.117)+advance-shoulderTravel
    const d=hypot(down,forward)
    const bend=(fore ? .41+.65*lift : .99+.54*lift)
    const flex=min(bend,safeAcos(((d-c+.001)**2-a*a-b*b)/(2*a*b)))
    const upper=sqrt(a*a+b*b+2*a*b*cos(flex))
    const axis=atan2(forward,down), sign=fore ? 1 : -1
    const knee=axis+sign*safeAcos((upper*upper+d*d-c*c)/(2*upper*d))
    const elbow=knee-sign*atan2(b*sin(flex),a+b*cos(flex))
    const shin=axis-sign*safeAcos((c*c+d*d-upper*upper)/(2*c*d))
    const rotations=[angles[0]-elbow,angles[1]-(elbow+sign*flex),angles[2]-shin,
      lift*((fore ? .37 : .28)+.44*sin(TAU*flight))]
    for(let i=0;i<4;i++) tilt(names[i],rotations[i]-(rotations[i-1]||0))
  }

  const frames=96
  for(let i=0;i<=frames;i++) {
    const t=i/frames, beat=TAU*2*(t-CONTACT/2), rise=-cos(beat)
    const rootY=.707+.026*rise
    times.push(t*PERIOD)
    append('root.position',0,rootY,0)
    tilt('neck1',.051+.030*sin(beat-.36))
    tilt('neck2',.021+.024*sin(beat-.88))
    tilt('head',-.083+.039*cos(beat-.56))
    for(const leg of legs) poseLeg(leg,t,rootY)
    for(let j=1;j<=3;j++) {
      tilt('tail'+j,(j===1 ? .24 : .065)+(.15/j)*sin(beat-.58*j)+.035*sin(TAU*t))
      tilt('mane3_'+j,.056*sin(beat-.7*j))
      tilt('mane4_'+j,.048*sin(beat-.7*j-.55))
    }
  }
  return new AnimationClip('lamb-trot',PERIOD,Array.from(tracks,([key,data])=>
    key.endsWith('.position') ? new VectorKeyframeTrack(key,times,data) : new QuaternionKeyframeTrack(key,times,data)))
}
