'use client'

import { useEffect, useRef } from 'react'

const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const colors = ['#d7eaff', '#b5d8f8', '#8bbbe9', '#5f9bd3', '#3475b3', '#174f88']

export default function DitheredRidges() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let start = 0
    let visible = true
    let pointer = -1000
    let lastDraw = 0

    const draw = (time: number) => {
      if (!visible) return
      if (!reduced.matches && time - lastDraw < 40) {
        frame = requestAnimationFrame(draw)
        return
      }
      lastDraw = time
      if (!start) start = time
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
        canvas.width = Math.round(width * scale)
        canvas.height = Math.round(height * scale)
      }
      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.clearRect(0, 0, width, height)

      const reveal = reduced.matches ? 1 : Math.min(1, (time - start) / 1500)
      const drift = reduced.matches ? 0 : time * 0.00035
      const cell = 4
      for (let layer = 0; layer < colors.length; layer++) {
        context.fillStyle = colors[layer]
        for (let x = 0; x < width; x += cell) {
          const u = x / Math.max(width, 1)
          const ridge = height * (0.48 + layer * 0.075)
            + Math.sin(u * 9.8 + layer * 1.6) * (17 + layer * 4)
            + Math.sin(u * 23 - layer * 2.1) * (7 + layer * 2)
          const mist = Math.max(0, 1 - Math.abs(x - pointer) / 160) * 24
          const valleyMist = Math.sin(u * 16 + drift + layer) * 5
          const top = height - (height - ridge) * reveal + mist + valleyMist
          for (let y = Math.floor(top / cell) * cell; y < height; y += cell) {
            const haze = Math.sin(u * 31 - drift * 2 + y * 0.025) * 2
            const edge = Math.min(1, Math.max(0, (y - top + 5 + haze) / 22))
            if (edge * 16 > bayer[((y / cell) & 3) * 4 + ((x / cell) & 3)]) {
              context.fillRect(x, y, cell - 0.8, cell - 0.8)
            }
          }
        }
      }
      if (!reduced.matches) frame = requestAnimationFrame(draw)
    }

    const restart = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    const resize = new ResizeObserver(restart)
    resize.observe(canvas)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) restart()
    })
    observer.observe(canvas)
    const onMove = (event: PointerEvent) => {
      pointer = event.clientX - canvas.getBoundingClientRect().left
      restart()
    }
    const onLeave = () => {
      pointer = -1000
      restart()
    }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    restart()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="block h-44 w-full md:h-64" />
}
