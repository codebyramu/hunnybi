import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

/* Split text into character spans for explosion effect */
export function splitChars(el) {
  if (!el) return []
  const text = el.textContent
  el.innerHTML = ''
  return text.split('').map(ch => {
    const span = document.createElement('span')
    span.textContent = ch === ' ' ? '\u00A0' : ch
    span.style.display = 'inline-block'
    span.style.willChange = 'transform, opacity'
    el.appendChild(span)
    return span
  })
}

/* Explode elements outward on scroll-out */
export function addExplodeOnLeave(trigger, targets, scrollContainer) {
  return ScrollTrigger.create({
    trigger,
    scroller: scrollContainer || window,
    start: 'bottom 60%',
    end: 'bottom top',
    scrub: 0.8,
    onUpdate: (self) => {
      const p = self.progress
      targets.forEach((el, i) => {
        if (!el) return
        const angle = (i / targets.length) * Math.PI * 2
        const dist = p * 120
        gsap.set(el, {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - p * 40,
          opacity: 1 - p * 1.4,
          scale: 1 - p * 0.3,
        })
      })
    },
  })
}

/* Implode elements from scattered positions on scroll-in */
export function addImplodeOnEnter(trigger, targets, scrollContainer) {
  return ScrollTrigger.create({
    trigger,
    scroller: scrollContainer || window,
    start: 'top 90%',
    end: 'top 20%',
    scrub: 1,
    onUpdate: (self) => {
      const p = self.progress
      targets.forEach((el, i) => {
        if (!el) return
        const angle = (i / targets.length) * Math.PI * 2 + i
        const dist = (1 - p) * 100
        gsap.set(el, {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          opacity: p,
          scale: 0.7 + p * 0.3,
          rotation: (1 - p) * (i % 2 === 0 ? 15 : -15),
        })
      })
    },
  })
}

/* ── STANDARD REVEAL (FADE UP) ── */
export function useFadeReveal(delay = 0) {
  const ref = useRef()
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        }
      )
    })
    return () => ctx.revert()
  }, [delay])
  return ref
}

/* ── SCRUB TILT ANIMATION WITH DYNAMIC ANGLES ── */
export function useScrubTilt(rotX = 45, rotY = -10, zOffset = -100) {
  const ref = useRef()
  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    
    if (el.parentElement) {
      el.parentElement.style.perspective = '2000px'
    }

    const ctx = gsap.context(() => {
      gsap.set(el, { 
        rotationX: rotX, 
        rotationY: rotY, 
        y: 80,
        z: zOffset, 
        opacity: 0.1, 
        transformOrigin: "bottom center" 
      });

      gsap.to(el, { 
        rotationX: 0, 
        rotationY: 0, 
        y: 0,
        z: 0, 
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          end: 'top 40%',
          scrub: 1,
        }
      })
    })
    return () => ctx.revert()
  }, [rotX, rotY, zOffset])
  return ref
}
