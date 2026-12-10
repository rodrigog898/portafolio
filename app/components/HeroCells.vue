<script setup lang="ts">
// Soft "cells" drifting behind the hero. Built to stay light:
// - 30 fps cap, few cells (fewer on small screens), device pixel ratio capped at 1.5
// - pauses when the hero is off screen or the tab is hidden
// - draws a single still frame when the user prefers reduced motion
const canvas = ref<HTMLCanvasElement | null>(null)

type Cell = { x: number; y: number; r: number; vx: number; vy: number; phase: number; speed: number; nucleus: number; tint: number }

onMounted(() => {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  if (!el || !ctx) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  let w = 0
  let h = 0
  let cells: Cell[] = []
  let colors = { a: '#111113', b: '#b9b6b0' }
  let boost = 1 // dark theme needs a bit more opacity to read

  const readColors = () => {
    const s = getComputedStyle(document.documentElement)
    colors = { a: s.getPropertyValue('--accent').trim() || colors.a, b: s.getPropertyValue('--accent-2').trim() || colors.b }
    boost = document.documentElement.dataset.theme === 'dark' ? 1.7 : 1
  }

  const seed = () => {
    const count = w < 700 ? 7 : 13
    const rand = (min: number, max: number) => min + Math.random() * (max - min)
    cells = Array.from({ length: count }, () => {
      const r = rand(18, w < 700 ? 55 : 85)
      return {
        x: rand(r, w - r), y: rand(r, h - r), r,
        vx: rand(-0.18, 0.18), vy: rand(-0.14, 0.14),
        phase: rand(0, Math.PI * 2), speed: rand(0.4, 0.9),
        nucleus: rand(0.22, 0.34), tint: Math.random(),
      }
    })
  }

  const resize = () => {
    const rect = el.getBoundingClientRect()
    w = rect.width
    h = rect.height
    el.width = Math.round(w * dpr)
    el.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (!cells.length) seed()
    if (reduced) draw(0)
  }

  // Wobbly closed shape: 8 points around the centre, radius modulated by time
  const blob = (c: Cell, t: number, scale: number) => {
    const n = 8
    const pts: [number, number][] = []
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      const k = 1 + 0.07 * Math.sin(t * c.speed + c.phase + i * 1.7) + 0.04 * Math.sin(t * 0.6 + i * 2.3)
      pts.push([c.x + Math.cos(a) * c.r * k * scale, c.y + Math.sin(a) * c.r * k * scale])
    }
    ctx.beginPath()
    for (let i = 0; i < n; i++) {
      const [x0, y0] = pts[i]!
      const [x1, y1] = pts[(i + 1) % n]!
      const mx = (x0 + x1) / 2
      const my = (y0 + y1) / 2
      if (i === 0) ctx.moveTo((pts[n - 1]![0] + x0) / 2, (pts[n - 1]![1] + y0) / 2)
      ctx.quadraticCurveTo(x0, y0, mx, my)
    }
    ctx.closePath()
  }

  // Dark theme: barely-there cells. Only a thin outline and the nucleus, no fill and no glow.
  const drawDark = (t: number) => {
    ctx.lineWidth = 1
    for (const c of cells) {
      const color = c.tint > 0.5 ? colors.a : colors.b
      blob(c, t, 1)
      ctx.globalAlpha = 0.16
      ctx.strokeStyle = color
      ctx.stroke()
      blob({ ...c, x: c.x + Math.sin(t * 0.5 + c.phase) * c.r * 0.12, y: c.y + Math.cos(t * 0.4 + c.phase) * c.r * 0.12 }, t * 1.3, c.nucleus)
      ctx.globalAlpha = 0.12
      ctx.fillStyle = color
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }

  const draw = (t: number) => {
    ctx.clearRect(0, 0, w, h)
    if (boost > 1) return drawDark(t)
    for (const c of cells) {
      const color = c.tint > 0.5 ? colors.a : colors.b
      // membrane
      blob(c, t, 1)
      ctx.globalAlpha = 0.07 * boost
      ctx.fillStyle = color
      ctx.fill()
      ctx.globalAlpha = 0.28 * boost
      ctx.lineWidth = 1.2
      ctx.strokeStyle = color
      ctx.stroke()
      // nucleus
      blob({ ...c, x: c.x + Math.sin(t * 0.5 + c.phase) * c.r * 0.12, y: c.y + Math.cos(t * 0.4 + c.phase) * c.r * 0.12 }, t * 1.3, c.nucleus)
      ctx.globalAlpha = 0.18 * boost
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }

  const step = () => {
    for (const c of cells) {
      c.x += c.vx
      c.y += c.vy
      if (c.x < c.r || c.x > w - c.r) c.vx *= -1
      if (c.y < c.r || c.y > h - c.r) c.vy *= -1
    }
  }

  let raf = 0
  let last = 0
  let visible = true
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop)
    if (now - last < 33) return // ~30 fps
    last = now
    step()
    draw(now / 1000)
  }
  const start = () => { if (!raf && visible && !document.hidden && !reduced) raf = requestAnimationFrame(loop) }
  const stop = () => { cancelAnimationFrame(raf); raf = 0 }

  readColors()
  resize()

  const ro = new ResizeObserver(() => { resize() })
  ro.observe(el)
  const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; visible ? start() : stop() })
  io.observe(el)
  const onVis = () => (document.hidden ? stop() : start())
  document.addEventListener('visibilitychange', onVis)
  const mo = new MutationObserver(() => { readColors(); if (reduced) draw(0) })
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  start()

  onBeforeUnmount(() => {
    stop()
    ro.disconnect()
    io.disconnect()
    mo.disconnect()
    document.removeEventListener('visibilitychange', onVis)
  })
})
</script>

<template>
  <canvas ref="canvas" class="cells" aria-hidden="true" />
</template>

<style scoped>
.cells {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  /* fade towards the text so it never competes with the headline */
  mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0.35), #000 55%);
}
</style>
