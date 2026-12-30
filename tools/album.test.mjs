import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {phraseKey, imageKey, cipherParams, unlock} from '../src/album-lock.js'

test('album opens only with the matching phrase and binds images to their names',async()=>{
  const random=n=>crypto.getRandomValues(new Uint8Array(n))
  const secret=random(32),phrase=crypto.randomUUID(),salt=random(16)
  const seal=async(key,name,plain)=>{
    const iv=random(12)
    return Buffer.concat([iv,Buffer.from(await crypto.subtle.encrypt(cipherParams(name,iv),key,plain))])
  }
  const file=Buffer.concat([salt,await seal(await phraseKey(phrase,salt),'index',Buffer.concat([secret,Buffer.from('{"n":1}')]))])
  const album=await unlock(file,phrase)
  assert.equal(album.manifest.n,1)
  await assert.rejects(unlock(file,crypto.randomUUID()))
  const photo=await seal(await imageKey(secret),'001.bin',random(42))
  assert.equal((await album.open('001.bin',photo)).byteLength,42)
  await assert.rejects(album.open('002.bin',photo))
  photo[14]^=1
  await assert.rejects(album.open('001.bin',photo))
})

test('online build is self-contained and has 72 encrypted images',()=>{
  const files=fs.readdirSync('docs/memories').sort()
  assert.equal(files.length,73)
  for(const [i,file] of files.entries()){
    assert.equal(file,i===72?'index.bin':String(i+1).padStart(3,'0')+'.bin')
    const encrypted=fs.readFileSync('docs/memories/'+file)
    assert.ok(encrypted.length>1024)
    assert.ok(!encrypted.subarray(0,16).includes('JFIF'))
  }
  for(const f of ['index.html','app.js','gate.js','assets/horse.glb','sound/Auld-Lang-Syne.wav']){
    assert.ok(fs.statSync('docs/'+f).size>1024)
  }
  for(const file of fs.readdirSync('docs',{recursive:true}))assert.doesNotMatch(file,/\.(png|jpg|jpeg|heic|webp)$/i)
  const html=fs.readFileSync('docs/index.html','utf8')
  assert.ok(html.includes('<title>新年快乐</title>'))
  assert.ok(!html.includes('data:image/jpeg'))
  assert.ok(!html.includes('<!-- GATE -->'))
})
