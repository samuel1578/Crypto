'use client'

import { useEffect, useRef } from 'react'

const BACKDROP = '/static/cms/imagery/hero-professional.svg'

const SCENES = [
  {
    title: 'Locked out of your wallet?',
    body: "A wallet you can't open isn't necessarily gone. Start with what you still remember.",
    tip: 'A wallet that may still be recoverable',
    src: '/static/cms/imagery/objects/card1.png',
    rotate: -8,
    width: 350,
  },
  {
    title: 'A few seed words can be enough.',
    body: 'Missing, misspelled, or out-of-order words can still give us a place to start.',
    tip: 'An incomplete recovery phrase',
    src: '/static/cms/imagery/objects/card2.png',
    rotate: 7,
    width: 350,
  },
  {
    title: 'The recovery work begins.',
    body: 'We recover forgotten passwords, partial seed phrases, and old wallet files. Your keys stay yours, and you owe nothing if recovery fails.',
    tip: 'Recovery work in progress',
    src: '/static/cms/imagery/objects/card3.png',
    rotate: -8,
    width: 390,
  },
]

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

export default function Hero() {
  const wrapRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const skyRef = useRef<HTMLImageElement>(null)
  const objectRefs = useRef<(HTMLImageElement | null)[]>([])
  const copyRefs = useRef<(HTMLDivElement | null)[]>([])
  const numberRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    let raf = 0

    const update = () => {
      raf = 0
      const stickyHeight = stickyRef.current?.offsetHeight ?? window.innerHeight
      const distance = wrap.offsetHeight - stickyHeight
      const progress = clamp01(distance > 0 ? -wrap.getBoundingClientRect().top / distance : 0)
      const scenePosition = progress * (SCENES.length - 1)
      const active = Math.round(scenePosition)

      objectRefs.current.forEach((image, index) => {
        if (!image) return
        const offset = scenePosition - index
        image.style.opacity = String(clamp01(1 - Math.abs(offset) * 1.6))
        image.style.transform = `translate(-50%, calc(-50% + ${(-offset * 48).toFixed(1)}px)) scale(${(
          1 - Math.min(Math.abs(offset), 1) * 0.08
        ).toFixed(3)}) rotate(${(SCENES[index].rotate + offset * 5).toFixed(1)}deg)`
      })

      copyRefs.current.forEach((copy, index) => {
        if (!copy) return
        const isActive = index === active
        copy.style.opacity = isActive ? '1' : '0'
        copy.style.transform = isActive
          ? 'translateY(0)'
          : `translateY(${index < active ? -12 : 12}px)`
        copy.style.pointerEvents = isActive ? 'auto' : 'none'
        copy.setAttribute('aria-hidden', isActive ? 'false' : 'true')
      })

      if (skyRef.current) {
        skyRef.current.style.filter = `brightness(${(0.82 + active * 0.08).toFixed(2)})`
      }
      if (numberRef.current) numberRef.current.textContent = `0${active + 1}`
      if (progressRef.current) progressRef.current.style.width = `${(progress * 100).toFixed(2)}%`
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={wrapRef} className="car-hero-story" aria-label="Crypto wallet recovery">
      <div ref={stickyRef} className="car-hero-story-stage">
        <img ref={skyRef} className="car-hero-story-sky" src={BACKDROP} alt="" aria-hidden="true" />
        <div className="car-hero-story-wash" aria-hidden="true" />

        <div className="car-hero-story-inner">
          <div className="car-hero-story-heading" data-motion-group="cascade">
            <span className="car-hero-story-kicker">
              A way back into your wallet <span aria-hidden="true">·</span> Self-custody recovery
            </span>
            <span className="car-hero-story-counter" aria-hidden="true">
              <span ref={numberRef}>01</span> / 03
            </span>
          </div>

          <div className="car-hero-story-content">
            <div className="car-hero-story-visual" aria-hidden="true">
              {SCENES.map((scene, index) => (
                <img
                  key={scene.src}
                  ref={(element) => {
                    objectRefs.current[index] = element
                  }}
                  className="car-hero-story-object"
                  data-car-tip={scene.tip}
                  src={scene.src}
                  alt=""
                  style={{
                    width: scene.width,
                    opacity: index === 0 ? 1 : 0,
                    transform: `translate(-50%, calc(-50% + ${index * 48}px)) rotate(${scene.rotate}deg)`,
                  }}
                />
              ))}
            </div>

            <div className="car-hero-story-copy">
              <div className="car-hero-story-scenes" aria-live="polite">
                {SCENES.map((scene, index) => (
                  <div
                    key={scene.src}
                    ref={(element) => {
                      copyRefs.current[index] = element
                    }}
                    className="car-hero-story-scene"
                    aria-hidden={index !== 0}
                  >
                    {index === 0 ? <h1>{scene.title}</h1> : <h2>{scene.title}</h2>}
                    <p>{scene.body}</p>
                  </div>
                ))}
              </div>

              <div className="car-home-hero-actions" data-motion-group="cascade" data-motion-hover-children="lift">
                <a href="/assessment" className="car-btn car-btn--primary car-btn--lg">
                  <span>Start a recovery&nbsp;&nbsp;→</span>
                </a>
                <a href="#process" className="car-btn car-btn--secondary car-btn--lg">
                  <span>See how it works</span>
                </a>
              </div>
              <p className="car-hero-story-promise" data-motion="up">
                Non-custodial <span aria-hidden="true">·</span> Your keys stay yours <span aria-hidden="true">·</span>{' '}
                Nothing recovered, nothing owed
              </p>
            </div>
          </div>

          <div className="car-hero-story-progress" aria-hidden="true" data-motion-group="cascade">
            <div className="car-hero-story-progress-track">
              <div ref={progressRef} className="car-hero-story-progress-fill" />
            </div>
            <span>Scroll to follow the clues</span>
          </div>
        </div>
      </div>
    </section>
  )
}
