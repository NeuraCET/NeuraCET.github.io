export function initNeuralField(canvas) {
  const ctx = canvas.getContext('2d', { alpha: true })

  if (!ctx) {
    return
  }

  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  const palette = [
    { r: 247, g: 242, b: 232 },
    { r: 255, g: 90, b: 31 },
    { r: 247, g: 255, b: 0 },
  ]
  let width = 0
  let height = 0
  let nodes = []
  let animationFrame = null
  let visible = false,
    previous = 0

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max)
  const random = (min, max) => min + Math.random() * (max - min)
  const rgba = (color, alpha) => `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`

  function makeNode(index) {
    const margin = 24
    const depth = random(0.62, 1.34)
    const color = index % 11 === 0 ? palette[2] : index % 4 === 0 ? palette[1] : palette[0]
    const x = random(-margin, width + margin)
    const y = random(-margin, height + margin)

    return {
      x,
      y,
      baseX: x,
      baseY: y,
      vx: random(-0.12, 0.12) * depth,
      vy: random(-0.1, 0.1) * depth,
      phase: random(0, Math.PI * 2),
      radius: random(1.15, 2.7) * depth,
      depth,
      color,
      signal: Math.random(),
    }
  }

  function buildNodes() {
    const count = Math.round(clamp((width * height) / 10500, 40, 126))
    nodes = Array.from({ length: count }, (_, index) => makeNode(index))
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = canvas.clientWidth
    height = canvas.clientHeight

    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    buildNodes()
    draw(performance.now())
    canvas.classList.add('painted')
  }

  function updateNodes(time, now) {
    const step = clamp((now - previous) / 16.67, 0, 2)
    previous = now
    const margin = 36

    nodes.forEach((node) => {
      node.baseX += node.vx * step * 1.6
      node.baseY += node.vy * step * 1.6

      if ((node.baseX < -margin && node.vx < 0) || (node.baseX > width + margin && node.vx > 0)) {
        node.vx *= -1
      }

      if ((node.baseY < -margin && node.vy < 0) || (node.baseY > height + margin && node.vy > 0)) {
        node.vy *= -1
      }

      const orbitX = Math.sin(time * 0.46 + node.phase) * 18 * node.depth
      const orbitY = Math.cos(time * 0.38 + node.phase * 0.8) * 14 * node.depth

      node.x = node.baseX + orbitX
      node.y = node.baseY + orbitY
    })
  }

  function drawConnections(time) {
    const maxDistance = clamp(Math.min(width, height) * 0.28, 135, 245)
    const maxDistanceSq = maxDistance * maxDistance

    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i]
        const b = nodes[j]
        const dx = a.x - b.x
        const dy = a.y - b.y
        const distanceSq = dx * dx + dy * dy

        if (distanceSq > maxDistanceSq) {
          continue
        }

        const distance = Math.sqrt(distanceSq)
        const proximity = 1 - distance / maxDistance
        const pulse = 0.72 + Math.sin(time * 2.2 + a.phase + b.phase) * 0.28
        const color = (i + j) % 13 === 0 ? palette[2] : (i + j) % 5 === 0 ? palette[1] : palette[0]

        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.lineWidth = 0.65 + proximity * 0.82
        ctx.strokeStyle = rgba(color, proximity * pulse * 0.35)
        ctx.stroke()

        if ((i + j) % 9 === 0) {
          const progress = (time * 0.16 + a.signal + b.signal) % 1
          const signalX = a.x + (b.x - a.x) * progress
          const signalY = a.y + (b.y - a.y) * progress

          ctx.beginPath()
          ctx.arc(signalX, signalY, 1.2 + proximity * 1.6, 0, Math.PI * 2)
          ctx.fillStyle = rgba(color, proximity * 0.86)
          ctx.fill()
        }
      }
    }
  }

  function drawNodes(time) {
    nodes.forEach((node, index) => {
      const pulse = 0.68 + Math.sin(time * 2.4 + node.phase) * 0.32

      ctx.beginPath()
      ctx.arc(node.x, node.y, node.radius + pulse * 0.95, 0, Math.PI * 2)
      ctx.fillStyle = rgba(node.color, 0.3 + pulse * 0.22)
      ctx.fill()

      if (index % 9 === 0) {
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * 3.2 + pulse * 1.8, 0, Math.PI * 2)
        ctx.lineWidth = 0.85
        ctx.strokeStyle = rgba(node.color, 0.12 + pulse * 0.1)
        ctx.stroke()
      }
    })
  }

  function draw(now) {
    const isReduced = reduceMotionQuery.matches
    const time = isReduced ? 0 : now * 0.001

    ctx.clearRect(0, 0, width, height)
    ctx.globalCompositeOperation = 'lighter'

    if (!isReduced) {
      updateNodes(time, now)
    }

    drawConnections(time)
    drawNodes(time)
    ctx.globalCompositeOperation = 'source-over'
  }

  function render(now) {
    draw(now)

    if (!reduceMotionQuery.matches) {
      animationFrame = window.requestAnimationFrame(render)
    }
  }

  function start() {
    if (animationFrame) {
      window.cancelAnimationFrame(animationFrame)
    }

    if (!visible) return
    if (reduceMotionQuery.matches) {
      draw(performance.now())
      return
    }

    animationFrame = window.requestAnimationFrame(render)
  }

  resizeCanvas()
  start()
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    start()
  }).observe(canvas)
  new ResizeObserver(resizeCanvas).observe(canvas)
  reduceMotionQuery.addEventListener('change', start)
}
