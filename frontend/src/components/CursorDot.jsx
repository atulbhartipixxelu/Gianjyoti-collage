import { useEffect, useRef } from 'react'

export default function CursorDot() {
  const ref = useRef(null)

  useEffect(() => {
    const dot = ref.current
    if (!dot) return undefined
    if (window.matchMedia('(pointer: coarse)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let frame = 0
    let x = -40
    let y = -40
    let dx = -40
    let dy = -40
    let visible = false

    const tick = () => {
      dx += (x - dx) * 0.28
      dy += (y - dy) * 0.28
      dot.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
      if (visible) dot.classList.add('is-on')
      frame = window.requestAnimationFrame(tick)
    }

    const onMove = (event) => {
      x = event.clientX
      y = event.clientY
      const node = event.target instanceof Element ? event.target : null
      const typing = node?.closest('input, textarea, select, [contenteditable="true"]')
      const hot = node?.closest('a, button, summary, label, [role="button"]')
      dot.classList.toggle('is-type', Boolean(typing))
      dot.classList.toggle('is-hot', Boolean(hot) && !typing)
      dot.classList.add('is-on')
      if (!visible) {
        dx = x
        dy = y
        visible = true
      }
    }

    const onLeave = () => {
      visible = false
      dot.classList.remove('is-on', 'is-hot', 'is-type')
    }

    window.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    frame = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="dot-cursor" ref={ref} aria-hidden="true" />
}
