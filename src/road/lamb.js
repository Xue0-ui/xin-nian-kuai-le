// The fleece and horns live in the bind space of the original rig.
// x across the shoulders, +y up, +z forward. No per-frame allocations or secondary clock.
import { BufferGeometry, Float32BufferAttribute, Uint16BufferAttribute, Vector3 } from 'three'

const { cos, sin, PI, max, min, exp } = Math, TAU = 2 * PI
const vec = (x,y,z) => new Vector3(x,y,z)
const mix = (a,b,t) => a + (b - a)*t
const smooth = (a,b,x) => {
  const t = max(0, min(1, (x-a)/(b-a)))
  return t*t*(3-2*t)
}
const pearl = [.83,.92,1], silver = [.48,.66,.94], cream = [1,.75,.5]
const blend = (a,b,t) => a.map((v,i) => mix(v,b[i],t))

// Uneven scallops rather than separate balls of wool. The coarser layers follow the ribs.
function fleece(x,y,z) {
  const a = cos(28*z+2*sin(17*y))*cos(23*y-7*x)
  const b = sin(47*x+7*z)*sin(40*y-17*z)*cos(37*z+6*x)
  const c = cos(64*z+4*sin(25*x))*cos(59*y-18*x)
  return .015*a + .007*b + .003*c
}

export function sculptLamb(mesh) {
  const source = mesh.geometry
  const {position:p, color:col, skinIndex:si, skinWeight:sw} = source.attributes
  const names = mesh.skeleton.bones.map(b => b.name)
  const positions = [], colors = [], joints = [], weights = [], indices = []
  const map = new Int32Array(p.count).fill(-1)
  const hair = names.map(n => /^(ear_|mane|forelock|tail)/.test(n))

  // Turn the muzzle slightly towards the viewer. All face accessories use this same frame.
  function headFrame(point, t=1) {
    const scale=1-.045*t
    const x=point.x*scale, z=(point.z-.465)*scale, angle=-.785*t
    point.x=x*cos(angle) + z*sin(angle) - .027*t
    point.z=.465 + z*cos(angle) - x*sin(angle) + .081*t
    point.y=1.25+(point.y-1.25)*scale-.012*t
    return point
  }

  // Shape the shared body surface in bind space. The coat follows the actual
  // shoulder and hip weights all the way into the leg instead of sliding over them.
  const pelvis=names.indexOf('hips'), chest=names.indexOf('chest')
  const limbToBody=names.map(name=>/^hind[12]_/.test(name) ? pelvis : /^fore[12]_/.test(name) ? chest : -1)
  const bell = (d,w) => exp(-((d/w)**2))
  for (let i=0; i<p.count; ++i) {
    if (hair[si.getX(i)] || hair[si.getY(i)] && sw.getY(i)>.001) continue
    const x=p.getX(i), y=p.getY(i), z=p.getZ(i)
    if (z < -.472 || y > 1.447) continue
    const face = smooth(.91,1.175,y+.51*(z-.38))*smooth(.17,.44,z)
    const rump = bell(z+.28,.19), breast=bell(z-.257,.16)
    const neck = smooth(.815,1.125,y)*smooth(.055,.34,z)*(1-face)
    const coat = smooth(.40,.67,y)*(1-smooth(1.02,1.205,y))*(1-face)
    const leg = 1-smooth(.19,.595,y)
    const hind = z<0, side = Math.sign(x)
    const centreX=side*(.115+.006*smooth(.39,.59,y))
    const centreZ=hind ? -.416+.021*smooth(.125,.41,y)+.205*smooth(.41,.60,y)
      : .266-.004*smooth(.125,.384,y)-.027*smooth(.384,.585,y)
    const muzzle=max(0,z-.595)
    const back=smooth(.79,.98,y)
    const point=vec(
      mix(x,centreX,leg*.186)*(1+coat*(.184+.044*breast-.043*rump)+neck*.115+.09*face),
      y+coat*(.145*(y-.765)+back*(.022+.028*bell(z,.19)+.012*rump+.013*breast))+.021*neck+.20*muzzle,
      mix(z,centreZ,leg*.154)+coat*(.048*Math.tanh(3.4*z)+.006*breast)+neck*.022-.442*muzzle
    )
    // Round the transition between the rump and the withers. The reference
    // section gradually disappears towards the breast, tail and moving legs.
    const join=smooth(-.365,-.156,z)*(1-smooth(.025,.235,z))*smooth(.514,.74,y)
    const centre=.784+.024*z
    const radius=Math.hypot(point.x/.253,(point.y-centre)/.264)
    if(join>0 && radius>.5) {
      const factor=mix(1,1/radius,.88*join)
      point.x*=factor
      point.y=centre+(point.y-centre)*factor
    }
    // Thin the coat evenly from hip to chest before adding the curls. A high
    // centre keeps the back close to the tail root and lifts the belly a little.
    const torso = smooth(.30,.515,point.y)*(1-smooth(1.03,1.235,point.y))*(1-face)
    point.x *= 1 - .058*torso
    point.y += (.847-point.y)*.068*torso
    // Ease the lower line into the thighs and the breast, keeping a soft rib cage.
    point.y += torso*(1-smooth(.51,.78,point.y))*(.018*rump+.022*breast+.006)
    point.z -= .016*breast*torso*(1-smooth(.72,.94,point.y))
    // The centre of the fleece spans the two thighs. Anchor it to the
    // trunk without pulling the outer, moving surface away from the leg.
    const underside = (1-smooth(.042,.145,Math.abs(x)))*smooth(.365,.511,y)
    const bellyLine = .54+.023*rump+.012*breast
    point.y += underside*max(0,bellyLine-point.y)*.77

    // Shallow soft locks, brightest along the shoulder and the arc of the back.
    const nap=fleece(point.x,point.y,point.z)*(.77*coat+.73*neck)
    const outward=vec(x, y-.775-.17*neck, z-min(.238,max(-.234,z))-.094*neck).normalize()
    const woolEdge=.007*coat*cos(32*z+3.8*x+2.1*sin(14*y))*smooth(.72,.95,y)
    point.addScaledVector(outward,nap+woolEdge)
    headFrame(point,face)
    map[i] = positions.length/3
    positions.push(point.x,point.y,point.z)
    const foot=1-smooth(.076,.118,y)
    const light=max(0,min(1,.2+.41*back+.105*breast+nap*10))
    const wool=blend([.155,.26,.56],[.67,.83,1],light)
    const rgb=blend([col.getX(i),col.getY(i),col.getZ(i)],cream,.42*foot)
    const coverage=min(1,coat+neck*.52)
    const contour=col.getW(i)>.96 && y>.38 && y<1.01
    const density=contour ? .042 : col.getW(i)*(1-.28*foot+coverage*(.05+.085*back))
    colors.push(...blend(rgb,wool,coverage*.82),density)
    // Keep the upper coat on the pelvis and rib cage as a leg extends. Blend
    // gradually into the original knee motion, with all four bone weights summing to one.
    const base=joints.length, support=mix(smooth(.393,.703,y)*.97,.97,underside)
    let anchor=-1, moved=0
    for(let k=0; k<4; ++k) {
      const id=si.getComponent(i,k), w=sw.getComponent(i,k)
      const transfer=limbToBody[id]>=0 ? w*support : 0
      if(transfer>0) { anchor=limbToBody[id]; moved+=transfer }
      joints.push(id)
      weights.push(w-transfer)
    }
    if(moved>0) {
      let target=base
      for(let k=base; k<base+4;k++) {
        if(joints[k]===anchor) {target=k; break}
        if(weights[k]<weights[target]) target=k
      }
      joints[target]=anchor
      weights[target]+=moved
    }
    if (join>.001) {
      const blend=smooth(.635,.924,y)*join
      const hip=smooth(.068,-.27,z)
      const rib=smooth(-.112,.233,z)
      for(let k=base;k<base+4;k++) weights[k]*=1-blend
      for(const [id,w] of [[pelvis,hip],[chest,rib],[names.indexOf('root'),1-hip-rib]]) {
        if(w<.0001 || blend===0) continue
        let target=base
        for(let k=base;k<base+4;k++) {
          if(joints[k]===id) {target=k;break}
          if(weights[k]<weights[target]) target=k
        }
        joints[target]=id;weights[target]+=w*blend
      }
    }
  }
  const old = source.index.array
  for (let i=0; i<old.length; i+=3) {
    const a=map[old[i]], b=map[old[i+1]], c=map[old[i+2]]
    if(a>=0 && b>=0 && c>=0) indices.push(a,b,c)
  }

  // Closed sections around a curve. Check the outward direction at each quad,
  // including on the mirrored side, for both the depth pass and the rim light.
  function surface(steps,sides,bone,section) {
    const start=positions.length/3, id=names.indexOf(bone)
    if(id<0) throw Error('Missing joint '+bone)
    for(let i=0; i<=steps; ++i) {
      const row = section(i/steps)
      for(let j=0; j<sides; ++j) {
        const [point,color,density] = row(j*TAU/sides)
        if (bone==='head') headFrame(point)
        positions.push(point.x,point.y,point.z)
        colors.push(...color,density)
        joints.push(id,0,0,0); weights.push(1,0,0,0)
      }
    }
    const v = i => vec().fromArray(positions,3*i)
    for(let i=0; i<steps; ++i) {
      const row = start+i*sides
      for(let j=0; j<sides; ++j) {
        const a=row+j, b=row+(j+1)%sides, c=a+sides, d=b+sides
        const va=v(a), normal=v(b).sub(va).cross(v(c).sub(va))
        const outward=va.sub(v(row+(j+sides/2)%sides))
        if(normal.dot(outward)>0) indices.push(a,b,c,c,b,d)
        else indices.push(a,c,b,c,d,b)
      }
    }
  }

  for(const side of [-1,1]) {
    // Ridged spiral. A wide root grows out from behind the temple, then rolls
    // up over the brow, behind the ear and back under itself to a fine tip.
    const curve = t => {
      const a=.46+6.95*t, r=.207-.173*t
      return vec(side*(.103+.124*smooth(0,.36,t)+.032*t),1.332+sin(a)*r,.406+cos(a)*r)
    }
    surface(128,18,'head',t=>{
      const axis=curve(t+.0001).sub(curve(t-.0001)).normalize()
      const up=axis.clone().cross(vec(side,0,0)).normalize()
      const across=up.clone().cross(axis).normalize()
      const rib = cos(TAU*(18*t+3*t*t))
      const w=(.05*(1-t)**.82+.003)*(.96+.052*rib)
      const point=curve(t)
      return angle=>{
        const normal=across.clone().multiplyScalar(cos(angle)).addScaledVector(up,sin(angle))
        const band=.5+.5*cos(3*angle-.8*t)
        const hue=blend([.98,.59,.25],pearl,.05+.29*band+.16*t+.13*rib)
        return [point.clone().addScaledVector(normal,w),hue,.54+.18*band+.04*rib]
      }
    })

    // Narrow cupped ears, pointing out and back rather than straight up.
    surface(26,20,'head',t=>{
      const centre = vec(side*(.107+.218*t),1.251+.055*sin(PI*t)-.085*t*t,.42-.322*t)
      const width=.064*sin(PI*(.025+.974*t))**.65
      return a=>{
        const mark=sin(a), open=cos(a)
        const v=centre.clone().add(vec(side*.57,0,.82).multiplyScalar(width*(.26*open+.38*mark*mark)))
        v.y+=mark*width
        return [v,open>0 ? blend([.85,.44,.36],pearl,mark*mark) : silver,.4+.37*mark**6]
      }
    })
  }
  // A tousled cap, with three irregular waves just above the eyes.
  surface(32,54,'head',t=>{
    const lat=(t-.5)*3.139
    return a=>{
      const k=cos(lat), x=.157*k*cos(a), z=.157*k*sin(a)
      const point=vec(x,1.396+.108*sin(lat),.552+z)
      const scallop=.013*cos(7*a+.9*sin(5*lat))*k + fleece(x,point.y,z)*.96
      point.addScaledVector(vec(x,point.y-1.4,z).normalize(),scallop)
      return [point,blend(silver,pearl,.4+.27*sin(7*a)*k),.55+.14*k*cos(7*a+.9*sin(5*lat))]
    }
  })
  // Short lifted, very soft tail. Tail particles still trail in the wind.
  surface(24,36,'tail1',t=>{
    const tip=sin(PI*(.001+.998*t))**.53
    return a=>{
      const r=tip*(.071+.006*cos(5*a+5*t)+.004*cos(12*t))
      const point=vec(r*cos(a),.92+.082*t+r*sin(a),-.396-.269*t+.22*r*sin(a))
      return [point,blend(silver,cream,.32*t*t),.60]
    }
  })
  // Wind caught in the outermost fleece. Two soft curls along the nape
  // and a short plume at the tail borrow the follow-through of the old rig.
  function bindTrail(start, steps, sides, boneNames, reach) {
    const chain = boneNames.map(name => names.indexOf(name))
    for(let i=start; i<positions.length/3; ++i) {
      const t=Math.floor((i-start)/sides)/steps*reach
      const a=smooth(0,.48,t), b=smooth(.48,1,t)
      joints[i*4+1]=chain[1]; joints[i*4+2]=chain[2]
      weights[i*4]=1-a; weights[i*4+1]=a-b; weights[i*4+2]=b
    }
  }
  for(let lock=0; lock<2; ++lock) {
    const bones = [1,2,3].map(i=>'mane'+(lock+3)+'_'+i)
    for(let n=0; n<11; ++n) {
      const base=positions.length/3, phase=2.4*n
      const span=.76+.22*sin(21*n+lock)
      surface(20,6,bones[0],u=>{
        const t=u*span, r=.0031*(1-.68*u)
        const x=-.072-.044*cos(phase+t*2.7)
        const y=1.157-.049*lock-.024*t+.031*sin(6.8*t+lock*.7)+.021*cos(phase+t*2.3)
        const z=.27-.035*lock-t*(.36-.035*lock)
        const color=blend([.53,.7,.98],cream,.57*u*u)
        return a=>[vec(x+r*sin(a),y+r*cos(a),z),color,.88-.6*u*u*u]
      })
      bindTrail(base,20,6,bones,span)
    }
  }
  // A few fine threads peel away from the tail and follow its existing chain.
  // The envelope fades before the third joint. Strands travel with the skeleton.
  for(let n=0; n<24; ++n) {
    const base=positions.length/3, phase=n*2.4, span=.71+.28*(.5+.5*sin(15*n))
    surface(23,6,'tail1',u=>{
      const t=u*span, r=.0039*(1-.77*u*u)
      const x=.05*cos(phase+1.6*t)
      const y=.961+.042*sin(5.4*t)-.089*t*t+.065*sin(phase+1.4*t)+.012*sin(7*t+phase)
      const z=-.485-.355*t
      const color=blend([.53,.73,1],cream,.76*u*u)
      return a=>[vec(x+r*sin(a),y+r*cos(a),z),color,.89-.82*u*u]
    })
    bindTrail(base,23,6,['tail1','tail2','tail3'],span)
  }
  const result=new BufferGeometry()
  result.setAttribute('position', new Float32BufferAttribute(positions,3))
  result.setAttribute('color', new Float32BufferAttribute(colors,4))
  result.setAttribute('skinIndex', new Uint16BufferAttribute(joints,4))
  result.setAttribute('skinWeight',new Float32BufferAttribute(weights,4))
  result.setIndex(indices)
  result.computeVertexNormals()
  mesh.geometry=result
  source.dispose()
}

