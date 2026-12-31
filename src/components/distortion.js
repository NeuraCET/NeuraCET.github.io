// React Bits Grid Distortion, adapted for Astro using sparse canvas tiles.
// Only paint displaced cells over the original photograph.
export function distortion(stage, image, canvas) {
  const context = canvas.getContext('2d')
  const enabled = matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)')
  const cells = new Map()
  let previous, frame, last, size
  function reset() {
    cancelAnimationFrame(frame)
    frame = previous = last = undefined
    cells.clear()
    context?.clearRect(0, 0, canvas.width, canvas.height)
  }
  function draw(now) {
    frame = undefined
    if (!enabled.matches || image.hidden || !image.naturalWidth) return reset()
    const decay = Math.pow(.85, last ? (now-last)/16.67 : 1)
    last = now
    const {width,height} = canvas
    const fit = getComputedStyle(image).objectFit === 'contain' ? Math.min : Math.max
    const scale = fit(width/image.naturalWidth,height/image.naturalHeight)
    const left = (width-image.naturalWidth*scale)/2
    const top = (height-image.naturalHeight*scale)/2
    context.clearRect(0,0,width,height)
    for (const [key,cell] of cells) {
      const {x,y,dx,dy} = cell
      if (Math.abs(dx)+Math.abs(dy)<.4) {
        cells.delete(key)
        continue
      }
      context.drawImage(image,(x-left-dx)/scale,(y-top-dy)/scale,size/scale,size/scale,x,y,size,size)
      cell.dx *= decay
      cell.dy *= decay
    }
    if (cells.size) frame = requestAnimationFrame(draw)
    else last = undefined
  }
  stage.addEventListener('pointerleave',()=>previous=undefined)
  stage.addEventListener('pointermove',event=>{
    if (!context || !enabled.matches || event.pointerType==='touch' || image.hidden || !image.naturalWidth) return
    const rect = canvas.getBoundingClientRect()
    const ratio = Math.min(devicePixelRatio,2)
    const width = Math.round(rect.width*ratio)
    const height = Math.round(rect.height*ratio)
    if (canvas.width!==width || canvas.height!==height) {
      reset()
      canvas.width=width
      canvas.height=height
      size=Math.ceil(width/34)
    }
    const x=(event.clientX-rect.left)*ratio
    const y=(event.clientY-rect.top)*ratio
    const origin=previous
    previous={x,y}
    if (!origin) return
    const radius=width*.11
    const limit=width*.06
    const clamp=value=>Math.max(-limit,Math.min(limit,value))
    for(let i=Math.floor((x-radius)/size)*size;i<x+radius;i+=size) {
      for(let j=Math.floor((y-radius)/size)*size;j<y+radius;j+=size) {
        const weight=1-Math.hypot(i+size/2-x,j+size/2-y)/radius
        if(weight<=0) continue
        const key=i+','+j
        const cell=cells.get(key) || {x:i,y:j,dx:0,dy:0}
        cell.dx=clamp(cell.dx+(x-origin.x)*weight)
        cell.dy=clamp(cell.dy+(y-origin.y)*weight)
        cells.set(key,cell)
      }
    }
    if(!frame) frame=requestAnimationFrame(draw)
  })
  return reset
}
