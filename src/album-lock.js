// Binary format: 16-byte salt (index only), 12-byte IV, AES-GCM ciphertext with 128-bit tag.
// File names are authenticated too. Each album gets an independent random content key.
const utf8 = new TextEncoder()
export async function phraseKey(phrase, salt) {
  const material=await crypto.subtle.importKey('raw',utf8.encode(phrase.normalize('NFC').trim()),'PBKDF2',false,['deriveKey'])
  return crypto.subtle.deriveKey(
    {name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},material,
    {name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export const imageKey=bytes=>crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt'])
export function cipherParams(name,iv) {
  return {name:'AES-GCM',iv,additionalData:utf8.encode('NewYear2027/v1/'+name),tagLength:128}
}
export function decrypt(key,name,bytes) {
  return crypto.subtle.decrypt(cipherParams(name,bytes.subarray(0,12)),key,bytes.subarray(12))
}
export async function unlock(bytes,phrase) {
  const wrapper=await phraseKey(phrase,bytes.subarray(0,16))
  const data=new Uint8Array(await decrypt(wrapper,'index',bytes.subarray(16)))
  const key=await imageKey(data.subarray(0,32))
  const manifest=JSON.parse(new TextDecoder().decode(data.subarray(32)))
  data.fill(0)
  return {manifest,open:(name,bytes)=>decrypt(key,name,bytes)}
}
