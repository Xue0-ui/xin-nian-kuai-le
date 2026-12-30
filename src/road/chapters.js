// Local 2027 adaptation of jingluoyun's Memory Road and zwxll's Galaxy New Year.
// Each renderer owns its own camera. Only the handoff needs both render loops.
import { Experience } from '../scene/Experience.js'
import { BlessingFinale } from '../ui/BlessingFinale.js'

const $ = name => document.getElementById(name)
const smooth = (lo,hi,x) => {
  const a = Math.max(0,Math.min(1,(x-lo)/(hi-lo)))
  return a*a*(3-2*a)
}
export function createChapters({hero,horse,line,viewer,closePhoto,music,reduced,restore}) {
  const body=document.body, film=$('film'), canvas=$('galaxy'), bar=$('journey')
  const nextButton=$('continue'), caption=nextButton.querySelector('span')
  const perPage=12, gallery=ASSETS.album
  const pages=Math.max(1,Math.ceil(gallery.length/perPage))
  function attachPhotos(){
    sky.fireworkPhotos=gallery.map(p=>p.src)
    showPage(0)
    // Render the orbital ribbons with the actual track count before the cut.
    if(!sky.active)sky.prepareHourglass()
  }
  const labels=['星河时间沙漏','星云与祝福','点亮烟花','回到星云']
  let sky, page=0, act=0, crossing=false, elapsed=0, active=false, ready=false, intro=false
  let oldExit=false, showId=0, queued=false, lastStep=-1000, wasFocused=false
  const finale=new BlessingFinale($('pyro'),music.firework,on=>{
    body.classList.toggle('celebrate',on)
    sky.setFinaleActive(on)
  })
  function guides(){
    const focus=sky?.mode==='FOCUS'
    bar.hidden=!ready || crossing || oldExit || intro
    $('return').hidden=act===0
    caption.textContent=focus?'收起':labels[act]
    nextButton.setAttribute('aria-label',caption.textContent)
    $('constellation').hidden=!active || intro || focus || act===3 || pages<2
    $('constellation').querySelector('span').textContent=(page+1)+' / '+pages
    $('authors').hidden=!active || intro || focus || act===3
  }
  function showPage(n) {
    if(active && !intro && page!==((n+pages)%pages))music.feedback('flip',{level:.72})
    page=(n+pages)%pages
    sky.hoveredPhotoId=null
    sky.photoWall.clear()
    gallery.slice(page*perPage,(page+1)*perPage).forEach(({src,w,h},i)=>{
      sky.photoWall.addPhoto({id:'shot-'+(page*perPage+i),dataUrl:src,aspect:w/h})
    })
    guides()
  }
  function setup(){
    if(sky)return
    sky=new Experience(canvas,{
      reducedMotion:reduced,
      onIntroComplete(){
        if(act!==1)return
        sky.startYearTransition(4.2)
        intro=false
        guides()
        if(queued){queued=false;next()}
      },
      onOpeningImpact:()=>music.scene('waist'),
      onIntroReveal:()=>music.scene('sky'),
      onCountdownTick:step=>music.sound('digit',{step,level:step===0 ? .64 : .47}),
      onCrownBurst:()=>music.sound('spark',{level:.8}),
      onSpark:(_point,x)=>music.feedback('spark',{pan:x*.65}),
      onFocusChange(){
        // setMode also emits this callback. Only play a close cue on an actual release.
        const focused=sky?.mode==='FOCUS'
        if(focused)music.feedback('flip')
        else if(wasFocused)music.feedback('tap',{level:.85})
        wasFocused=focused
        guides()
      },
      onPhotoFireworksChange(playing){
        if(!playing && act===3){act=2;music.scene('sky');guides()}
      },
      onFireworkSound:music.firework,
      onError:err=>{console.error(err);backToRoad()}
    })
    sky.setAge('2027')
    sky.setScatterBlessingLines(['新年快乐','愿你所盼，皆有回响','愿你常有出发的勇气','也有慢下来的闲心','愿好朋友常在身边','下一程，去看更远的风景'])
    sky.setAutoRotate(true)
    sky.treeParticles.prepareCountdown()
    attachPhotos()
    sky.photoFireworks.prepare(sky.renderer)
    finale.prepare(['2027','新年快乐'])
  }
  function launch(){
    if(!ready || oldExit || line.held || crossing)return
    setup()
    crossing=true
    elapsed=0
    intro=true
    act=1
    body.classList.add('crossing')
    $('sky').inert=true
    film.style.transition='none'
    sky.scatterFactor=0
    sky.formHourglass()
    canvas.style.opacity='1'
    music.feedback('tap')
    music.scene('crossing',reduced)
    guides()
  }
  function update(dt,leaving){
    if(leaving){if(!oldExit){oldExit=true;guides()}return}
    if(!ready && line.clock>=2.8){ready=true;guides()}
    if(!crossing)return
    const seconds=reduced ? .55 : 2.15
    elapsed+=dt
    const u=Math.min(1,elapsed/seconds)
    if(u>=.22 && !sky.active)sky.resume()
    // The two cameras have different fields of view. Aim the live road particles
    // at the actual projected throat of the hourglass, including on portrait screens.
    sky.camera.updateMatrixWorld()
    hero.uniforms.uArrival.value.copy(sky.waist).project(sky.camera)
    if(!reduced)hero.uniforms.uDepart.value=u
    if(!reduced && u>.08)horse.mesh.visible=false
    film.style.opacity=String(1-smooth(.36,.99,u))
    if(u<1)return
    crossing=false
    active=true
    body.classList.remove('crossing')
    body.classList.add('cosmos')
    canvas.setAttribute('aria-hidden','false')
    film.style.opacity=''
    guides()
  }
  function endShow(){
    showId++
    finale.cancel()
    sky.photoFireworks.stop()
    sky.cancelCountdown()
  }
  function backToRoad(){
    if(!sky)return
    const resume=active
    act=0
    music.scene('road')
    music.feedback('tap')
    intro=queued=crossing=active=false
    endShow()
    sky.suspend()
    sky.exitFocus()
    sky.setMode('TREE')
    sky.frozen=false
    body.classList.remove('cosmos','crossing')
    $('sky').inert=false
    canvas.style.opacity=''
    canvas.setAttribute('aria-hidden','true')
    film.style.opacity=''
    film.style.transition=''
    hero.uniforms.uDepart.value=0
    horse.mesh.visible=true
    guides()
    if(resume)restore()
  }
  function play(){
    act=3
    music.scene('show')
    music.feedback('tap')
    guides()
    sky.hoveredPhotoId=sky.hoveredBlessingId=null
    const id=++showId
    // Stagger the first prints while the fireworks are already in flight.
    const warm=async()=>{
      for(const src of sky.fireworkPhotos.slice(0,3)){
        await new Promise(resolve=>requestAnimationFrame(resolve))
        if(id!==showId || act!==3 || sky.photoFireworks.playing)return
        await sky.photoFireworks.preload([src],{mobile:sky.mobile})
      }
    }
    warm()
    finale.play({age:'2027',sender:'2027',fireworkText:'新年快乐'},()=>{
      if(id!==showId||act!==3)return
      sky.startPhotoFireworks({skipEmptyFinale:true})
    })
  }
  function scatter(){
    act=2
    music.scene('sky')
    music.feedback('explode')
    endShow()
    sky.completeYearTransition()
    sky.setMode('SCATTER')
    guides()
  }
  function next(){
    if(viewer.open){closePhoto();return}
    if(!ready || oldExit || line.held)return
    if(intro){queued=true;return}
    if(performance.now()-lastStep<360)return
    lastStep=performance.now()
    if(act===0){launch();return}
    sky.frozen=false
    if(sky.mode==='FOCUS'){sky.exitFocus();return}
    if(act===1)scatter()
    else if(act===2)play()
    else scatter()
  }
  function back(){
    if(act===0)return
    if(sky.mode==='FOCUS'){sky.exitFocus();return}
    sky.frozen=false
    if(act===1)backToRoad()
    else if(act===3)scatter()
    else{act=1;music.feedback('gather');sky.setMode('TREE');guides()}
  }
  $('prior').onclick=()=>showPage(page-1)
  $('later').onclick=()=>showPage(page+1)
  $('return').onclick=back
  nextButton.onclick=next
  addEventListener('contextmenu',e=>{
    if(oldExit||!ready||e.target.closest('a,nav'))return
    e.preventDefault()
    next()
  })
  addEventListener('keydown',e=>{
    if(e.repeat || e.altKey || e.ctrlKey || e.metaKey || oldExit || !ready || viewer.open)return
    const key=e.key.toLowerCase()
    if(key==='arrowright'){e.preventDefault();next()}
    else if(key==='arrowleft'||key==='escape')back()
    else if(active && !intro){
      if(key==='g' && act!==3)sky.grabNearestPhoto()
      if(key==='r' && act!==3){if(sky.mode!=='FOCUS' && act===2)music.feedback('gather');sky.resetView();act=1;guides()}
      if(key==='f')$('screen').click()
      if(key===' ' && act!==3 && !e.target.closest('button')){e.preventDefault();sky.frozen=!sky.frozen}
      if((key==='x'||key==='2')&&act===1)next()
      if((key==='t'||key==='1')&&act===2)back()
      if((key==='pageup'||key==='pagedown')&&act<3&&sky.mode!=='FOCUS')showPage(page+(key==='pageup'?-1:1))
    }
  })
  return {prepare:setup,get inSky(){return active},get away(){return crossing||active},update,next}
}
