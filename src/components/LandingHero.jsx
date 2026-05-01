import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { splitChars } from '../utils/scrollFX'
gsap.registerPlugin(ScrollTrigger)

const PX = Array.from({ length: 20 }, (_, i) => ({
  id: i, x: 8 + (i * 4.6) % 84, y: 8 + (i * 7.1) % 80,
  s: 2 + (i % 4), d: 6 + (i % 5), delay: (i * 0.28) % 4,
}))

export default function LandingHero({ visible }) {
  const sectionRef  = useRef()
  const line1Ref    = useRef()
  const line2Ref    = useRef()
  const subRef      = useRef()
  const ctaRef      = useRef()
  const badgeRef    = useRef()
  const scrollRef   = useRef()
  const blobRef     = useRef()
  const hasRun      = useRef(false)

  /* ── ENTRANCE ANIMATION ── */
  useEffect(() => {
    if (!visible || hasRun.current) return
    hasRun.current = true

    const chars1 = splitChars(line1Ref.current)
    const chars2 = splitChars(line2Ref.current)

    const tl = gsap.timeline({ delay: 0.25 })

    /* blob pulse in */
    tl.fromTo(blobRef.current,
      { scale: 0.4, opacity: 0 },
      { scale: 1, opacity: 1, duration: 2.2, ease: 'power2.out' }, 0
    )

    /* Line 1 — chars fly in from random scatter */
    tl.fromTo(chars1,
      { opacity: 0, y: () => gsap.utils.random(-80, 80), x: () => gsap.utils.random(-60, 60), rotation: () => gsap.utils.random(-30, 30), scale: 0.4 },
      { opacity: 1, y: 0, x: 0, rotation: 0, scale: 1, duration: 1.0, stagger: 0.035, ease: 'expo.out' },
      0.4
    )

    /* Line 2 — implode from exploded positions */
    tl.fromTo(chars2,
      { opacity: 0, y: () => gsap.utils.random(-100, 100), x: () => gsap.utils.random(-80, 80), rotation: () => gsap.utils.random(-45, 45), scale: 0 },
      { opacity: 1, y: 0, x: 0, rotation: 0, scale: 1, duration: 1.1, stagger: 0.04, ease: 'expo.out' },
      0.75
    )

    tl.fromTo(subRef.current,
      { opacity: 0, y: 24, filter: 'blur(6px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' }, 1.5
    )
    tl.fromTo(badgeRef.current,
      { opacity: 0, scale: 0.85, y: 14 },
      { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'back.out(1.4)' }, 1.75
    )
    tl.fromTo(ctaRef.current?.children || [],
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.6, ease: 'power2.out' }, 2.0
    )
    tl.fromTo(scrollRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8 }, 2.4
    )
  }, [visible])

  /* ── EXPLODE OUT ON SCROLL-PAST ── */
  useEffect(() => {
    if (!sectionRef.current) return
    const explodeTargets = [line1Ref.current, line2Ref.current, subRef.current, badgeRef.current]

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'bottom 55%',
        end: 'bottom -20%',
        scrub: 1.2,
        onUpdate: (self) => {
          const p = self.progress
          explodeTargets.forEach((el, i) => {
            if (!el) return
            const dir = i % 2 === 0 ? 1 : -1
            gsap.set(el, {
              opacity: 1 - p * 1.6,
              y: -p * (60 + i * 20),
              x: dir * p * (30 + i * 15),
              scale: 1 - p * 0.15,
              filter: `blur(${p * 4}px)`,
            })
          })
          if (ctaRef.current) {
            gsap.set(ctaRef.current, { opacity: 1 - p * 2, y: -p * 40 })
          }
          if (scrollRef.current) {
            gsap.set(scrollRef.current, { opacity: Math.max(0, 0.7 - p * 3) })
          }
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="section"
      style={{
        minHeight: '100svh',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
        paddingTop: 'var(--nav-h)',
      }}
    >
      <div className="hex-bg" />

      {/* Honey image bg */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundImage: 'url(/images/honey_drip.png)',
        backgroundSize: 'cover', backgroundPosition: 'center 35%',
        opacity: 0.1, filter: 'saturate(1.4)',
        pointerEvents: 'none',
      }} />

      {/* Radial dark vignette */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'radial-gradient(ellipse 85% 75% at 50% 50%, transparent 5%, rgba(5,3,2,.65) 60%, rgba(5,3,2,.97) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Amber blob glow */}
      <div ref={blobRef} style={{
        position: 'absolute', zIndex: 2,
        top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 'clamp(260px,55vw,650px)', height: 'clamp(260px,55vw,650px)',
        background: 'radial-gradient(ellipse, rgba(200,134,10,.06) 0%, transparent 70%)',
        animation: 'blobMorph 12s ease-in-out infinite',
        filter: 'blur(18px)',
        opacity: 0, pointerEvents: 'none',
      }} />

      {/* Floating honey particles */}
      {PX.map(p => (
        <div key={p.id} style={{
          position: 'absolute', zIndex: 3,
          left: `${p.x}%`, top: `${p.y}%`,
          width: p.s, height: p.s, borderRadius: '50%',
          background: `rgba(245,200,66,${.12 + (p.id % 4) * .08})`,
          boxShadow: `0 0 ${p.s * 4}px rgba(245,200,66,.25)`,
          animation: `floatY ${p.d}s ${p.delay}s ease-in-out infinite`,
          pointerEvents: 'none',
        }} />
      ))}

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 4, width: '100%', maxWidth: '900px', padding: '0 clamp(16px,4vw,40px)' }}>

        {/* Ornament */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '12px', marginBottom: 'clamp(16px,3vh,28px)',
        }}>
          <div style={{ height: 1, width: 'clamp(30px,5vw,60px)', background: 'linear-gradient(to right, transparent, #c8860a)' }} />
          <span style={{ fontFamily: 'Cinzel', fontSize: 'clamp(7px,1.2vw,9px)', letterSpacing: '4px', color: '#c8860a', textTransform: 'uppercase' }}>
            Pure by Nature · Pure by Promise
          </span>
          <div style={{ height: 1, width: 'clamp(30px,5vw,60px)', background: 'linear-gradient(to left, transparent, #c8860a)' }} />
        </div>

        {/* Headline 1 */}
        <div style={{ overflow: 'hidden', marginBottom: '4px' }}>
          <h1 ref={line1Ref} style={{
            fontFamily: 'Cinzel', fontWeight: 300,
            fontSize: 'clamp(1.9rem,6.5vw,6.5rem)',
            color: '#f0e6d0', lineHeight: 1.05, letterSpacing: '.02em',
          }}>Pure Nature.</h1>
        </div>

        {/* Headline 2 */}
        <div style={{ overflow: 'hidden', marginBottom: 'clamp(16px,2.5vh,24px)' }}>
          <h1 ref={line2Ref} style={{
            fontFamily: 'Cinzel', fontWeight: 700,
            fontSize: 'clamp(1.9rem,6.5vw,6.5rem)',
            background: 'linear-gradient(135deg,#c8860a,#f5c842,#e8a020)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            lineHeight: 1.05, letterSpacing: '.02em',
          }}>Pure Happiness.</h1>
        </div>

        {/* Subtitle */}
        <p ref={subRef} style={{
          fontFamily: 'IM Fell English, serif', fontStyle: 'italic',
          fontSize: 'clamp(.9rem,1.8vw,1.4rem)',
          color: '#c9b99a', letterSpacing: '.05em',
          marginBottom: 'clamp(16px,2.5vh,28px)', opacity: 0,
        }}>
          Raw · Unfiltered · Premium Honey & Nuts
        </p>

        {/* Price badge */}
        <div ref={badgeRef} style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(245,200,66,.07)',
          border: '1px solid rgba(245,200,66,.2)',
          borderRadius: '100px', padding: 'clamp(6px,1vh,9px) clamp(14px,2vw,20px)',
          marginBottom: 'clamp(24px,4vh,40px)', opacity: 0,
        }}>
          <span style={{ fontSize: 'clamp(13px,2vw,17px)' }}>🍯</span>
          <span style={{ fontFamily: 'Cinzel', fontSize: 'clamp(7px,1.1vw,10px)', letterSpacing: '2px', color: '#f5c842', textTransform: 'uppercase' }}>
            Starting at ₹20 · Safe Delivery
          </span>
        </div>

        {/* CTAs */}
        <div ref={ctaRef} style={{
          display: 'flex', gap: 'clamp(10px,2vw,18px)',
          justifyContent: 'center', flexWrap: 'wrap',
        }}>
          <a href="#products" className="btn btn-gold">Explore Products →</a>
          <a href="#story" className="btn btn-outline">Our Story</a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} style={{
        position: 'absolute', bottom: 'clamp(20px,4vh,36px)', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        zIndex: 5, opacity: 0,
      }}>
        <span style={{ fontFamily: 'Cinzel', fontSize: 'clamp(6px,1vw,8px)', letterSpacing: '4px', color: 'rgba(200,134,10,.55)', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <div style={{ width: 1, height: 'clamp(36px,6vh,52px)', overflow: 'hidden', position: 'relative' }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, #c8860a, transparent)',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%   { transform: scaleY(0); transform-origin: top; opacity: 0; }
          40%  { transform: scaleY(1); opacity: 1; }
          100% { transform: scaleY(0); transform-origin: bottom; opacity: 0; }
        }
      `}</style>
    </section>
  )
}
