import { useEffect, useRef } from 'react'

export default function NetworkBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationFrame
    let width = 0
    let height = 0
    let points = []
    const mouse = { x: -1000, y: -1000 }

    const createPoints = () => {
      const count = Math.min(76, Math.max(38, Math.floor((width * height) / 15000)))
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: Math.random() * 1.1 + 0.45
      }))
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * ratio)
      canvas.height = Math.floor(height * ratio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      createPoints()
    }

    const handlePointerMove = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const handlePointerLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)

      for (const point of points) {
        if (!reduceMotion) {
          point.x += point.vx
          point.y += point.vy
          if (point.x < 0 || point.x > width) point.vx *= -1
          if (point.y < 0 || point.y > height) point.vy *= -1
        }

        context.beginPath()
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2)
        context.fillStyle = 'rgba(147, 197, 253, 0.72)'
        context.fill()

        const pointerDistance = Math.hypot(point.x - mouse.x, point.y - mouse.y)
        if (pointerDistance < 140) {
          context.beginPath()
          context.moveTo(point.x, point.y)
          context.lineTo(mouse.x, mouse.y)
          context.strokeStyle = `rgba(96, 165, 250, ${0.58 * (1 - pointerDistance / 140)})`
          context.lineWidth = 1.1
          context.stroke()
        }
      }

      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const dx = points[i].x - points[j].x
          const dy = points[i].y - points[j].y
          const distance = Math.hypot(dx, dy)

          if (distance < 125) {
            context.beginPath()
            context.moveTo(points[i].x, points[i].y)
            context.lineTo(points[j].x, points[j].y)
            context.strokeStyle = `rgba(96, 165, 250, ${0.38 * (1 - distance / 125)})`
            context.lineWidth = 0.75
            context.stroke()
          }
        }
      }

      if (!reduceMotion) animationFrame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerleave', handlePointerLeave)
    draw()

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] h-screen w-screen pointer-events-none"
      aria-hidden="true"
    />
  )
}
