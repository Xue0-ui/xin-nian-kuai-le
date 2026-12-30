// A light, slightly staggered bound. Match the ground under the hooves, then
// solve the joints in the rig's sagittal plane. Bake once, including the seam,
// so the regular mixer can still crossfade into the tunnel leap.
import { AnimationClip, QuaternionKeyframeTrack, VectorKeyframeTrack } from 'three'

const { sin, cos, atan2, hypot, acos, PI, min, max, sqrt } = Math
const TAU = 2*PI
export const STRIDE_SECONDS = .6, ROAD_SPEED = 3.1
const travel = ROAD_SPEED * STRIDE_SECONDS
const angle = v => acos(max(-1, min(1, v)))

export function boundClip(skeleton) {
  const joints = new Map(skeleton.bones.map(b => [b.name,b.position]))
  const values = new Map(), times = []
  function add(name,...v) {
    if (!values.has(name)) values.set(name,[])
    values.get(name).push(...v)
  }
  const rotate = (name,a) => add(name+'.quaternion', sin(.5*a), 0, 0, cos(.5*a))

  // The rig has its local -Y pointing forwards and Z upwards at rest.
  function offset(p, pitch) {
    return { z:-p.y*cos(pitch)+p.z*sin(pitch), y:p.y*sin(pitch)+p.z*cos(pitch) }
  }
  const legs = []
  for (const fore of [true,false]) for (const side of ['l','r']) {
    const names = [1,2,3,4].map(i => (fore?'fore':'hind')+i+'_'+side)
    const links = names.slice(1).map(n => joints.get(n))
    const lead = side==='r' ? 1 : -1
    legs.push({
      names, fore, lead,
      centre: fore ? .529+.067*lead : .064*lead,
      contact: fore ? .206 : .224,
      rest: links.map(p => atan2(-p.y,-p.z)),
      lengths: links.map(p => hypot(p.y,p.z)),
    })
  }

  function stride(leg,t,bodyY,bodyPitch,trunkPitch) {
    const {names,fore,lead,centre,contact,rest,lengths:[a,b,c]} = leg
    const phase = (1+t-centre+.5*contact)%1
    const u = max(0,(phase-contact)/(1-contact))
    // Position and velocity agree on both sides of strike and toe-off.
    // The hoof swings a little past each end of the contact patch.
    const arch = 16*u*u*(1-u)*(1-u)
    const ends = 1-2*u
    const recovery = u*u*(3-2*u) + arch*(.052*ends-.105*ends**7)
    // Carry the forefeet forward in suspension as the hind feet trail.
    // The reach vanishes with zero velocity and acceleration at contact.
    const v = fore ? u : 1-u
    const reachWave = 54*arch*v**7*(1-v)
    // Leave room between the toe of the back foot and the folded forefoot.
    const gather = 74*arch*v*(1-v)**9
    // The leading leg takes a longer, lower arc. The other folds closer
    // to the body and clears the ground before the next stride.
    const advance = travel*(.5*contact-phase+recovery) + (fore ? .106 : -.098)*reachWave
      + lead*(fore ? .05 : .062)*arch + (fore ? .043 : -.055)*gather
    const lift = arch*(1+(fore ? .15 : .16)*sin(TAU*u)+.57*ends*ends)
    const hoofZ = (fore ? .321 : -.393) + lead*.014 + advance
    const hoofY = .125 + (fore ? .223 : .187)*lift + (fore ? .088 : .063)*reachWave
      - lead*(fore ? .026 : .030)*arch

    const base = offset(joints.get(fore?'chest':'hips'),bodyPitch)
    const anchor = joints.get(names[0])
    // Let the shoulder blade slide over the ribs as the leg reaches.
    const slide = (fore ? .19 : .05)*advance
    const top = offset({y:anchor.y-slide,z:anchor.z},trunkPitch)
    const reach = bodyY + base.y + top.y - hoofY
    const forward = hoofZ - base.z - top.z
    // Ease the shoulder down through the last few centimetres of reach.
    // Keep a reserve of bend so the joint never snaps straight.
    const limit = a+b+c-(fore ? .009 : .017)
    const excess = reach - sqrt(limit*limit-forward*forward)
    const drop = .5*(excess+hypot(excess,.022))
    add(names[0]+'.position',anchor.x,anchor.y-slide-drop*sin(trunkPitch),anchor.z-drop*cos(trunkPitch))
    const down = reach-drop
    const d = hypot(down,forward)
    // The carpus folds forwards, the hock backwards. Allocate part of
    // the bend to the upper joint before solving the remaining triangle.
    const sign = fore ? 1 : -1
    const desired = fore ? .66+.97*lift : 1.29+.42*lift
    const maxFlex = angle(((d-c)**2-a*a-b*b)/(2*a*b))
    const flex = desired/(1+(desired/maxFlex)**6)**(1/6)
    const upper = sqrt(a*a+b*b+2*a*b*cos(flex))
    const axis = atan2(forward,down)
    const knee = axis + sign*angle((upper*upper+d*d-c*c)/(2*upper*d))
    const first = knee - sign*atan2(b*sin(flex),a+b*cos(flex))
    const last = axis - sign*angle((c*c+d*d-upper*upper)/(2*c*d))
    const toe = arch*((fore ? .38 : .29) + (fore ? .72 : .54)*sin(TAU*u))
      + (fore ? -.15 : .19)*reachWave
    const pitch = [rest[0]-first,rest[1]-first-sign*flex,rest[2]-last,toe]
    for (let i=0;i<4;i++) rotate(names[i],pitch[i]-(i ? pitch[i-1] : trunkPitch))
  }

  const frames = 144
  for (let i=0;i<=frames;i++) {
    const t=i/frames, w=TAU*t
    times.push(t*STRIDE_SECONDS)
    // A high flight off the back legs, then a smaller gathered suspension.
    const y=.767-.032*cos(2*w-.19)+.025*sin(w-.16)
    const pitch=-.080*cos(w-.30), chest=-.132*cos(w-.53), hips=-.103*cos(w+.15)
    add('root.position',0,y,0)
    rotate('root',pitch-PI/2)
    rotate('chest',chest-pitch)
    rotate('hips',hips-pitch)
    for (const leg of legs) stride(leg,t,y,pitch,leg.fore ? chest : hips)

    // Delay the head and counter the shoulder tilt. The tip of the tail
    // and the two ripples of fleece follow the body with increasing lag.
    const neck=.105+.046*cos(w-1.32)+.038*sin(2*w-1.22)
    const gaze=-.024-.064*cos(w-.85)+.041*sin(2*w-1.29)
    rotate('neck1',.61*(neck-chest))
    rotate('neck2',.39*(neck-chest))
    rotate('head',gaze-neck)
    for(let j=1;j<=3;j++) {
      rotate('tail'+j,(j===1 ? .32 : .041)+(.16*sin(2*w-.69*j)+.122*cos(w-.52*j))/j)
      rotate('mane3_'+j,.047*sin(2*w-.61*j))
      rotate('mane4_'+j,.04*sin(2*w-.61*j-.38))
    }
  }
  return new AnimationClip('lamb-bound',STRIDE_SECONDS,Array.from(values,([name,data]) =>
    name.endsWith('.position') ? new VectorKeyframeTrack(name,times,data) : new QuaternionKeyframeTrack(name,times,data)))
}
