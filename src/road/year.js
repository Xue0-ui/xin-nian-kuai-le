// The figures of the film: points inside a year and its outline. The numerals are Playfair Display Italic with its tall lining figures.
// Canvas text cannot switch on that font feature, so the word is drawn through an SVG.
import { fetchFile } from './fetch.js'
import { inkOf, pickInk } from './ink.js'
import { even, outline } from './outline.js'
import { randomSource } from './random.js'

export const NUMERALS = 'fonts/numerals.woff2'
export const WIDE = 5.2, TALL = 1.9       // metres of the year: it is as wide as this, and never taller

// Shape just the swash of the lining 7. The white span marks the glyph in the
// offscreen mask. The main diagonal, its round foot and 202 use the original ink.
// Adjust before both the particle sample and the contour pass so the two agree.
export function fitSeven(image) {
  const {width:w,height:h,data}=image
  let left=w, top=h, right=0, bottom=0
  for(let y=0; y<h; ++y) for(let x=Math.floor(w*.5); x<w; ++x) {
    const i=4*(w*y+x)
    if(data[i]<128 || data[i+3]<48) continue
    left=Math.min(left,x); right=Math.max(right,x)
    top=Math.min(top,y); bottom=Math.max(bottom,y)
  }
  const width=right-left+1, height=bottom-top+1
  if(width<10 || height<10) return
  const smooth=(a,b,x)=>{
    const u=Math.max(0,Math.min(1,(x-a)/(b-a)))
    return u*u*(3-2*u)
  }
  const dx=Math.round(.061*width), mask=new Uint8Array(width*height)
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    const i=4*((top+y)*w+left+x)
    if(data[i]>127) { mask[y*width+x]=data[i+3]; data[i+3]=0 }
  }
  // Retain the arch and stem. Replace just the loop to the left with a
  // tapered entrance stroke. Top and underside meet at the same soft tip.
  for(let x=0;x<width;x++) {
    const u=x/width
    const tip=.095, join=.38, blend=smooth(.245,join,u)
    const t=Math.max(0,Math.min(1,(u-tip)/(join-tip)))
    const edge=.117*(1-t)**2.25+.005
    const belly=.122-.048*(1-(1-t)**3)+.028*t*t
    const startX=Math.round(x-.105*width*(1-smooth(.2,.68,u)))
    let first=height,last=0
    if (startX>=0 && u<join) {
      for(let sy=0;sy<.18*height;sy++) {
        if(mask[sy*width+startX]>100) { first=Math.min(sy,first);last=sy }
        else if(first<height) break
      }
    }
    const from=edge*height*(1-blend)+first*blend
    const to=belly*height*(1-blend)+last*blend
    for(let y=0;y<height;y++) {
      const v=y/height, dst=4*((top+y)*w+left+x-dx)+3
      let alpha=mask[y*width+x]
      if(v<.46 && u+.9*v<.71) {
        if (u<tip || v>.187) continue
        alpha=u<join ? Math.round(255*Math.max(0,Math.min(1,y-from+.5,to-y+.5))) : mask[y*width+startX]
      }
      data[dst]=Math.max(data[dst],alpha)
    }
  }
}

// The year on a canvas, cut to its ink with a margin of `pad` pixels. `size`: height of the letters in pixels. `rest`: called again and again, so that the work can be done in small bites.
export async function figures(text, fontUrl, size = 640, pad = 12, rest = () => {}) {
  const bytes = await fetchFile(fontUrl)
  let raw = ''
  for (let i = 0; i < bytes.length; i += 8192) raw += String.fromCharCode(...bytes.subarray(i, i + 8192))
  const w = Math.ceil(size * (.75 * text.length + .5)), h = Math.ceil(size * 1.4)
  const image = new Image()
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <style>@font-face{font-family:Year;src:url(data:font/woff2;base64,${btoa(raw)})}
    text{font:400 ${size}px Year;font-feature-settings:"lnum"}</style>
    <text x="${w / 2}" y="${size}" text-anchor="middle">${text==='2027' ? '202<tspan fill="white">7</tspan>' : text}</text></svg>`)
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = w; canvas.height = h
  const ink = canvas.getContext('2d', { willReadFrequently: true })
  ink.drawImage(image, 0, 0)
  await new Promise(done => setTimeout(done, 60))   // the embedded font may arrive one frame late
  ink.clearRect(0, 0, w, h)
  ink.drawImage(image, 0, 0)
  const bitmap=ink.getImageData(0,0,w,h)
  if (text==='2027') {
    fitSeven(bitmap)
    ink.putImageData(bitmap,0,0)
  }
  const alpha = bitmap.data
  let [left, right, top, low] = [w, 0, h, 0]
  await rest()
  for (let y = 0; y < h; y++) {
    if (!(y & 31)) await rest()
    for (let x = 0; x < w; x++) if (alpha[(y * w + x) * 4 + 3] > 60) { left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); low = y }
  }
  const cut = document.createElement('canvas')
  cut.width = right - left + 1 + pad * 2; cut.height = low - top + 1 + pad * 2
  cut.getContext('2d', { willReadFrequently: true }).drawImage(canvas, pad - left, pad - top)
  return cut
}

export async function yearPoints(text, count, fontUrl) {
  const canvas = await figures(text, fontUrl), { width: w, height: h } = canvas, metre = Math.min(WIDE / w, TALL / h)
  const found = inkOf(canvas)
  const random = randomSource(2026), out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const [x, y, rim] = pickInk(found, random)
    // A little thickness gives the figures a body when the camera moves.
    out[i * 3] = (x - w / 2) * metre
    out[i * 3 + 1] = (h / 2 - y) * metre
    out[i * 3 + 2] = (random() - .5) * (rim ? .3 : .22)
  }
  // The outline of the figures, for the hologram: every third pixel is fine enough.
  const step = 3, gw = Math.floor(w / step), gh = Math.floor(h / step), alpha = canvas.getContext('2d').getImageData(0, 0, w, h).data, value = new Float32Array(gw * gh)
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { let sum = 0; for (let k = 0; k < 9; k++) sum += alpha[((y * step + Math.floor(k / 3)) * w + x * step + k % 3) * 4 + 3]; value[y * gw + x] = sum / 2295 }
  const scale = step * metre, contour = outline(value, gw, gh).map(loop => even(loop.map(([x, y]) => [(x + .33 - gw / 2) * scale, (gh / 2 - y - .33) * scale]), .022))
  return { points: out, contour }
}
