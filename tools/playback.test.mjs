import test from 'node:test'
import assert from 'node:assert/strict'
import {sampleFireworkImage, PhotoFireworks} from '../src/scene/PhotoFireworks.js'

test('firework particles retain the original positions, colours and opacity',()=>{
  const cloud=sampleFireworkImage(Uint8ClampedArray.of(
    255,100,20,255, 5,6,7,0, 90,20,40,12, 0,44,203,128
  ),2,2)
  const seed=n=>{ const s=Math.sin((n+1)*12.9898)*43758.5453;return s-Math.floor(s) }
  assert.deepEqual(cloud.positions,Float32Array.of(-.25,.25,seed(0),.25,-.25,seed(12)))
  assert.deepEqual(cloud.colors,Float32Array.of(1,100/255,20/255,0,44/255,203/255))
  assert.deepEqual(cloud.opacity,Float32Array.of(1,128/255))
})

test('warming the show does not start playback or double-load a print',async()=>{
  const decoded=[]
  const show=new PhotoFireworks(()=>{},async id=>{
    decoded.push(id)
    return sampleFireworkImage(Uint8Array.of(1,2,3,255),1,1)
  })
  show.prepare({compile(scene){assert.equal(scene.children.length,3)}})
  assert.equal(show.playing,false)
  await show.preload(['first','next'])
  show.start(['first','next'])
  await Promise.resolve()
  assert.deepEqual(decoded,['first','next'])
  assert.equal(show.run.pending.length,1)
  show.stop()
  assert.equal(show.playing,false)
  show.dispose()
})
