'use client'

import { animate } from 'framer-motion'
import { useEffect } from 'react'

type MotionElement = HTMLElement | SVGElement

const GROUP_DIRECTIONS = ['left', 'up', 'right', 'pop'] as const
const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function isMotionElement(element: Element): element is MotionElement {
  return element instanceof HTMLElement || element instanceof SVGElement
}

export default function MotionEngine() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const initialized = new WeakSet<MotionElement>()
    const hoverListeners = new Map<MotionElement, { enter: () => void; leave: () => void }>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || !isMotionElement(entry.target)) return

          const element = entry.target
          observer.unobserve(element)
          const parsedDelay = Number(element.getAttribute('data-motion-delay') ?? '0')
          animate(
            element,
            { opacity: 1, x: 0, y: 0, scale: 1 },
            {
              duration: window.matchMedia('(max-width: 760px)').matches ? 0.48 : 0.68,
              delay: Number.isFinite(parsedDelay) ? Math.min(Math.max(parsedDelay, 0), 0.4) : 0,
              ease: REVEAL_EASE,
              onComplete: () => element.style.removeProperty('will-change'),
            },
          )
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    const addHover = (element: MotionElement) => {
      if (!finePointer.matches || hoverListeners.has(element)) return

      const enter = () => {
        const lift = element.getAttribute('data-motion-hover') === 'lift'
        animate(element, { y: lift ? -5 : 0, scale: lift ? 1.025 : 1.04 }, { duration: 0.2, ease: 'easeOut' })
      }
      const leave = () => {
        animate(element, { y: 0, scale: 1 }, { duration: 0.24, ease: 'easeOut' })
      }

      element.addEventListener('pointerenter', enter)
      element.addEventListener('pointerleave', leave)
      hoverListeners.set(element, { enter, leave })
    }

    const registerElement = (element: MotionElement) => {
      if (!initialized.has(element) && element.hasAttribute('data-motion')) {
        if (element.getClientRects().length > 0) {
          const direction = element.getAttribute('data-motion')
          const distance = window.matchMedia('(max-width: 760px)').matches ? 20 : 32
          let x = 0
          let y = 0
          let scale = 1

          if (direction === 'left') x = -distance
          else if (direction === 'right') x = distance
          else if (direction === 'down') y = -distance
          else if (direction === 'pop') {
            y = distance / 2
            scale = 0.92
          } else if (direction !== 'fade') y = distance

          element.style.opacity = '0'
          element.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`
          element.style.willChange = 'opacity, transform'
          initialized.add(element)
          observer.observe(element)
        }
      }

      if (element.hasAttribute('data-motion-hover')) addHover(element)
    }

    const registerGroup = (group: MotionElement) => {
      Array.from(group.children).forEach((child, index) => {
        if (!isMotionElement(child)) return

        if (!child.hasAttribute('data-motion')) {
          child.setAttribute('data-motion', GROUP_DIRECTIONS[index % GROUP_DIRECTIONS.length])
        }
        if (!child.hasAttribute('data-motion-delay')) {
          child.setAttribute('data-motion-delay', String(Math.min(index * 0.08, 0.32)))
        }
        const hover = group.getAttribute('data-motion-hover-children')
        if (hover && !child.hasAttribute('data-motion-hover')) {
          child.setAttribute('data-motion-hover', hover)
        }
      })
    }

    const registerTree = (root: MotionElement) => {
      if (root.matches('[data-motion-group]')) registerGroup(root)
      root.querySelectorAll('[data-motion-group]').forEach((group) => {
        if (isMotionElement(group)) registerGroup(group)
      })

      if (root.matches('[data-motion], [data-motion-hover]')) registerElement(root)
      root.querySelectorAll('[data-motion], [data-motion-hover]').forEach((element) => {
        if (isMotionElement(element)) registerElement(element)
      })
    }

    registerTree(document.body)

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        if (
          record.type === 'attributes' &&
          record.target instanceof Element &&
          isMotionElement(record.target)
        ) {
          registerTree(record.target)
          return
        }
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element) || !isMotionElement(node)) return
          const parent = node.parentElement
          if (parent && isMotionElement(parent) && parent.matches('[data-motion-group]')) {
            registerGroup(parent)
          }
          registerTree(node)
        })
      })
    })
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    })

    const onResize = () => registerTree(document.body)
    window.addEventListener('resize', onResize)

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      window.removeEventListener('resize', onResize)
      hoverListeners.forEach(({ enter, leave }, element) => {
        element.removeEventListener('pointerenter', enter)
        element.removeEventListener('pointerleave', leave)
      })
    }
  }, [])

  return null
}
