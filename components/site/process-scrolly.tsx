'use client'

import { Fragment, useEffect, useRef } from 'react'

const GRADE_B = [0.5, 0.72, 0.92, 1.1]
const GRADE_S = [0.45, 0.7, 0.95, 1.2]

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function sample(keys: number[], t: number) {
  const i = Math.min(keys.length - 2, Math.max(0, Math.floor(t)))
  return keys[i] + (keys[i + 1] - keys[i]) * (t - i)
}

const STEPS = [
  {
    n: '01',
    title: 'Tell us what you remember',
    body: "Wallet type, password fragments, where the file lives. Even 'it was something about our dog' helps.",
  },
  {
    n: '02',
    title: 'We onboard your data',
    body: "Your encrypted wallet backup comes in self-serve — or with your account representative's help, if you'd rather not do it alone.",
  },
  {
    n: '03',
    title: 'The machines get to work',
    body: 'We generate millions of candidate passwords from your fragments and test them against your wallet.',
  },
  {
    n: '04',
    title: 'Your wallet stays yours',
    body: 'Recovery is not guaranteed. If we recover access, the agreed 20% fee is taken only from recovered funds; if we recover nothing, you owe nothing.',
  },
]

const OBJECTS = [
  { src: '/static/cms/imagery/objects/card2.png', rotate: 7, width: 250 },
  { src: '/static/cms/imagery/objects/card1.png', rotate: -9, width: 220 },
  { src: '/static/cms/imagery/objects/card3.png', rotate: -6, width: 200 },
  { src: '/static/cms/imagery/objects/card1.png', rotate: -8, width: 240 },
]

const OBJECT_SHADOW = 'drop-shadow(0 20px 24px rgba(14, 22, 38, 0.28))'
const COPY_TRANSITION =
  'opacity 0.35s var(--ease-out), transform 0.35s var(--ease-out)'

export default function ProcessScrolly() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const skyRef = useRef<HTMLImageElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const objectRefs = useRef<(HTMLImageElement | null)[]>([])
  const copyRefs = useRef<(HTMLDivElement | null)[]>([])
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])
  const tickRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    let raf = 0

    const update = () => {
      raf = 0
      const rect = wrap.getBoundingClientRect()
      const sticky = stickyRef.current
      const stickyHeight = sticky ? sticky.offsetHeight : window.innerHeight
      const total = rect.height - stickyHeight
      const progress = clamp01(total > 0 ? -rect.top / total : 0)
      const stepPos = progress * (STEPS.length - 1)
      const active = Math.round(stepPos)

      if (skyRef.current) {
        skyRef.current.style.filter = `brightness(${sample(GRADE_B, stepPos).toFixed(
          3,
        )}) saturate(${sample(GRADE_S, stepPos).toFixed(3)})`
      }

      objectRefs.current.forEach((img, i) => {
        if (!img) return
        const d = stepPos - i
        img.style.opacity = String(clamp01(1 - Math.abs(d) * 1.7))
        const rotate = OBJECTS[i].rotate
        img.style.transform = `translate(-50%, calc(-50% + ${(-d * 80).toFixed(1)}px)) rotate(${
          rotate + d * 6
        }deg)`
      })

      copyRefs.current.forEach((copy, i) => {
        if (!copy) return
        const isActive = i === active
        copy.style.opacity = isActive ? '1' : '0'
        copy.style.transform = isActive
          ? 'translateY(0)'
          : `translateY(${i < active ? -14 : 14}px)`
        copy.style.pointerEvents = isActive ? 'auto' : 'none'
        copy.setAttribute('aria-hidden', isActive ? 'false' : 'true')
      })

      if (barRef.current) {
        barRef.current.style.width = `${(progress * 100).toFixed(2)}%`
      }

      numRefs.current.forEach((num, i) => {
        if (!num) return
        num.style.color =
          i === active
            ? 'var(--text-primary)'
            : i < active
              ? 'var(--orange-400)'
              : 'var(--gray-300)'
      })

      tickRefs.current.forEach((tick, i) => {
        if (!tick) return
        tick.style.background = i < active ? 'var(--orange-400)' : 'var(--gray-200)'
      })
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
    <div className="car-proc-scrolly" ref={wrapRef} style={{ height: '320vh', position: 'relative' }}>
      <div
        className="car-rails"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          pointerEvents: 'none',
        }}
      />
      <div
        data-proc-sticky
        className="car-proc-sticky"
        ref={stickyRef}
        style={{
          position: 'sticky',
          top: 0,
          height: '100dvh',
          overflow: 'hidden',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          paddingTop: 92,
        }}
      >
        <div
          className="car-proc-heading"
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--container-pad) var(--space-4)',
            boxSizing: 'border-box',
            width: '100%',
          }}
        >
          <h2 data-motion="up" style={{ font: 'var(--type-h1)', letterSpacing: 'var(--tracking-display)' }}>
            How a recovery works
          </h2>
        </div>
        <div style={{ borderTop: '1px solid var(--border-default)' }} aria-hidden="true" />
        <div
          className="car-proc-main"
          style={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div
            className="car-proc-inner"
            style={{
              maxWidth: 'var(--container-max)',
              margin: '0 auto',
              padding: 'var(--space-6) var(--container-pad)',
              boxSizing: 'border-box',
              width: '100%',
            }}
          >
            <div
              className="car-proc-layout"
              style={{
                display: 'grid',
                gridTemplateColumns: '1.05fr 1fr',
                gap: 'var(--space-8)',
                alignItems: 'center',
              }}
            >
              <div
                className="car-proc-visual"
                aria-hidden="true"
                style={{
                  position: 'relative',
                  height: 'clamp(300px, 44vh, 420px)',
                  borderRadius: 'var(--radius-card)',
                  border: '1px solid var(--border-default)',
                  overflow: 'hidden',
                }}
              >
                <img
                  data-proc-sky
                  ref={skyRef}
                  src="/static/cms/imagery/sky.617e8f4a8866.webp"
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: `brightness(${GRADE_B[0]}) saturate(${GRADE_S[0]})`,
                  }}
                />
                {OBJECTS.map((object, i) => (
                  <img
                    key={`${object.src}-${i}`}
                    data-proc-object
                    data-rotate={object.rotate}
                    ref={(el) => {
                      objectRefs.current[i] = el
                    }}
                    src={object.src}
                    alt=""
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '52%',
                      width: object.width,
                      maxWidth: '55%',
                      opacity: i === 0 ? 1 : 0,
                      transform: `translate(-50%, calc(-50% + ${i * 80}px)) rotate(${
                        object.rotate - i * 6
                      }deg)`,
                      filter: OBJECT_SHADOW,
                    }}
                  />
                ))}
                <div
                  className="car-proc-copy"
                  style={{
                    position: 'absolute',
                    left: 0,
                    bottom: 0,
                    height: 4,
                    width: '100%',
                    background: 'rgba(255, 255, 255, 0.4)',
                  }}
                />
                <div
                  data-proc-bar
                  ref={barRef}
                  style={{
                    position: 'absolute',
                    left: 0,
                    bottom: 0,
                    height: 4,
                    width: '0%',
                    background: 'var(--orange-400)',
                  }}
                />
              </div>

              <div
                style={{
                  alignSelf: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-6)',
                  paddingRight: 'var(--space-4)',
                }}
              >
                <div className="car-proc-copy-stack" style={{ position: 'relative', minHeight: 220 }}>
                  {STEPS.map((step, i) => (
                    <div
                      key={step.n}
                      data-proc-copy
                      ref={(el) => {
                        copyRefs.current[i] = el
                      }}
                      aria-hidden={i === 0 ? 'false' : 'true'}
                      style={{
                        position: 'absolute',
                        inset: '0 0 auto 0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--space-3)',
                        opacity: i === 0 ? 1 : 0,
                        transform: i === 0 ? 'translateY(0)' : 'translateY(14px)',
                        transition: COPY_TRANSITION,
                        pointerEvents: i === 0 ? 'auto' : 'none',
                      }}
                    >
                      <span
                        style={{
                          font: 'var(--type-mono)',
                          fontSize: 'var(--text-xs)',
                          letterSpacing: '0.02em',
                          color: 'var(--text-muted)',
                        }}
                      >
                        Step {step.n} / 04
                      </span>
                      <h3 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--tracking-display)' }}>
                        {step.title}
                      </h3>
                      <p
                        style={{
                          font: 'var(--type-body-lg)',
                          color: 'var(--text-secondary)',
                          maxWidth: '44ch',
                        }}
                      >
                        {step.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  className="car-proc-progress"
                  style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}
                  aria-hidden="true"
                >
                  {STEPS.map((step, i) => (
                    <Fragment key={step.n}>
                      {i > 0 && (
                        <span
                          data-proc-tick
                          ref={(el) => {
                            tickRefs.current[i - 1] = el
                          }}
                          style={{
                            width: 28,
                            height: 2,
                            borderRadius: 2,
                            background: 'var(--gray-200)',
                            transition: 'background-color 0.3s var(--ease-out)',
                          }}
                        />
                      )}
                      <span
                        data-proc-num
                        ref={(el) => {
                          numRefs.current[i] = el
                        }}
                        style={{
                          font: 'var(--type-mono)',
                          fontSize: 'var(--text-sm)',
                          color: i === 0 ? 'var(--text-primary)' : 'var(--gray-300)',
                          transition: 'color 0.3s var(--ease-out)',
                        }}
                      >
                        {step.n}
                      </span>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--border-default)' }} aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
