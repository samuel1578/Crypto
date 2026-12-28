'use client'

import { useEffect, useRef, useState } from 'react'

export default function TipBubble() {
  const [enabled, setEnabled] = useState(false)
  const bubbleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia?.('(hover: hover)').matches) setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const bubble = bubbleRef.current
    if (!bubble) return

    let active: Element | null = null
    let raf = 0
    let pointerX = 0
    let pointerY = 0

    const place = () => {
      raf = 0
      const half = bubble.offsetWidth / 2
      const x = Math.min(window.innerWidth - 8 - half, Math.max(8 + half, pointerX))
      bubble.style.left = `${x}px`
      bubble.style.top = `${pointerY}px`
    }

    const onMove = (event: MouseEvent) => {
      if (!active) return
      pointerX = event.clientX
      pointerY = event.clientY
      if (!raf) raf = requestAnimationFrame(place)
    }

    const onOver = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest?.('[data-car-tip]') ?? null
      if (!target || target === active) return
      active = target
      bubble.textContent = target.getAttribute('data-car-tip')
      pointerX = event.clientX
      pointerY = event.clientY
      place()
      bubble.classList.add('car-tip-bubble--show')
      bubble.setAttribute('aria-hidden', 'false')
    }

    const onOut = (event: MouseEvent) => {
      if (!active) return
      const target = (event.target as Element | null)?.closest?.('[data-car-tip]') ?? null
      if (target !== active) return
      if (event.relatedTarget && active.contains(event.relatedTarget as Node)) return
      active = null
      bubble.classList.remove('car-tip-bubble--show')
      bubble.setAttribute('aria-hidden', 'true')
    }

    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    document.addEventListener('mousemove', onMove, { passive: true })

    return () => {
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      document.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return <div ref={bubbleRef} className="car-tip-bubble" role="tooltip" aria-hidden="true" />
}
