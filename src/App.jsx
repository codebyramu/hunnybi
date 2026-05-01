import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import MeshDisplacement from './components/MeshDisplacement'
import Navigation       from './components/Navigation'
import LandingHero      from './components/LandingHero'
import Products         from './components/Products'
import FloatingBees     from './components/FloatingBees'
import { Story, About, Reviews, Contact } from './components/Sections'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [show, setShow]     = useState(false)
  const dotRef   = useRef()
  const ringRef  = useRef()
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  /* ── Custom cursor (desktop only) ── */
  useEffect(() => {
    if (isMobile) return
    let rafId
    let tx = 0, ty = 0, rx = 0, ry = 0

    const onMove = (e) => { tx = e.clientX; ty = e.clientY }
    window.addEventListener('mousemove', onMove)

    const tick = () => {
      if (dotRef.current) {
        dotRef.current.style.left = tx + 'px'
        dotRef.current.style.top  = ty + 'px'
      }
      if (ringRef.current) {
        rx += (tx - rx) * 0.12
        ry += (ty - ry) * 0.12
        ringRef.current.style.left = rx + 'px'
        ringRef.current.style.top  = ry + 'px'
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [isMobile])

  /* ── Mount App ── */
  useEffect(() => {
    setShow(true)
  }, [])

  /* ── Section transition FX: add honey-drip separator lines on scroll ── */
  useEffect(() => {
    if (!show) return
    // Give DOM time to settle
    const t = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 400)
    return () => clearTimeout(t)
  }, [show])

  return (
    <>
      {/* ── Honey mesh background ── */}
      <MeshDisplacement />
      
      {/* ── Floating Bees Motion Graphics ── */}
      {show && <FloatingBees />}

      {/* ── Custom cursor ── */}
      {!isMobile && (
        <>
          <div className="cursor-dot"  ref={dotRef}  />
          <div className="cursor-ring" ref={ringRef} />
        </>
      )}

      {/* ── Main content ── */}
      <div style={{
        position: 'relative', zIndex: 10,
        opacity: show ? 1 : 0,
        transition: 'opacity 1.1s ease',
      }}>
        <Navigation />

        <main>
          <LandingHero visible={show} />

          {/* Honey-drip section separator */}
          <HoneySeparator />
          <Products />

          <HoneySeparator flip />
          <Story />

          <HoneySeparator />
          <About />

          <HoneySeparator />
          <Reviews />

          <HoneySeparator flip />
          <Contact />
        </main>
      </div>
    </>
  )
}

/* ── Decorative honey-drip SVG separator between sections ── */
function HoneySeparator({ flip = false }) {
  return (
    <div style={{
      position: 'relative', zIndex: 11, height: 'clamp(30px,5vw,56px)',
      overflow: 'visible', pointerEvents: 'none',
      transform: flip ? 'scaleX(-1)' : 'none',
      marginTop: '-1px',
    }}>
      <svg
        viewBox="0 0 1440 56" preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        {/* Wave */}
        <path
          d="M0,28 C240,56 480,0 720,28 C960,56 1200,0 1440,28 L1440,56 L0,56 Z"
          fill="rgba(200,134,10,0.05)"
        />
        {/* Drip blobs */}
        {[100,280,480,660,860,1060,1240,1380].map((x, i) => (
          <ellipse
            key={i} cx={x} cy={28}
            rx={10 + (i % 3) * 5} ry={6 + (i % 2) * 4}
            fill={`rgba(245,200,66,${0.04 + (i % 3) * 0.02})`}
          />
        ))}
        {/* Thin drip lines */}
        {[200,520,820,1100].map((x, i) => (
          <line key={`l${i}`} x1={x} y1={0} x2={x} y2={28 + i * 4}
            stroke="rgba(200,134,10,0.15)" strokeWidth="1.5"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  )
}
