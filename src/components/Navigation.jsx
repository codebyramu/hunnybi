import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const LINKS = [
  { id:'hero',     label:'Home'     },
  { id:'products', label:'Products' },
  { id:'story',    label:'Story'    },
  { id:'about',    label:'Why Us'   },
  { id:'reviews',  label:'Reviews'  },
  { id:'contact',  label:'Contact'  },
]

export default function Navigation() {
  const [open, setOpen]       = useState(false)
  const [active, setActive]   = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef()

  /* shrink nav on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* track active section */
  useEffect(() => {
    const els = LINKS.map(l => document.getElementById(l.id)).filter(Boolean)
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { threshold: 0.4 }
    )
    els.forEach(e => obs.observe(e))
    return () => obs.disconnect()
  }, [])

  /* animate menu in */
  useEffect(() => {
    if (!menuRef.current) return
    if (open) {
      gsap.fromTo('.m-link', { opacity:0, y:20 }, { opacity:1, y:0, stagger:.06, duration:.4, ease:'power2.out', delay:.1 })
    }
  }, [open])

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth' })
    setActive(id); setOpen(false)
  }

  return (
    <>
      {/* ── TOP BAR ── */}
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:200,
        height:'var(--nav-h)',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0 clamp(16px,4vw,48px)',
        background: scrolled ? 'rgba(5,3,2,.94)' : 'rgba(5,3,2,.6)',
        backdropFilter: scrolled ? 'blur(20px)' : 'blur(8px)',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'blur(8px)',
        borderBottom: scrolled ? '1px solid rgba(200,134,10,.12)' : '1px solid transparent',
        transition:'all .4s ease',
      }}>
        {/* Logo */}
        <button onClick={() => go('hero')} style={{
          display:'flex', flexDirection:'column', gap:'2px', cursor:'pointer',
        }}>
          <span style={{
            fontFamily:'Cinzel', fontWeight:700,
            fontSize:'clamp(14px,2.2vw,18px)', letterSpacing:'4px',
            background:'linear-gradient(135deg,#c8860a,#f5c842)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>HUNNYBI</span>
          <span style={{ fontFamily:'Cinzel', fontSize:'clamp(5px,0.8vw,7px)', letterSpacing:'2px', color:'rgba(200,134,10,.5)', textTransform:'uppercase' }}>
            Pure by Nature · Pure by Promise
          </span>
        </button>

        {/* Desktop links */}
        <div style={{ display:'flex', gap:'clamp(12px,2.5vw,32px)', alignItems:'center' }} className="desktop-links">
          {LINKS.map(l => (
            <button key={l.id} onClick={() => go(l.id)} style={{
              fontFamily:'Cinzel', fontSize:'clamp(7px,1vw,9px)', letterSpacing:'2px',
              textTransform:'uppercase', color: active===l.id ? '#f5c842' : 'rgba(240,230,208,.5)',
              padding:'4px 0', position:'relative', transition:'color .3s',
              borderBottom: active===l.id ? '1px solid rgba(245,200,66,.5)' : '1px solid transparent',
            }}>{l.label}</button>
          ))}
        </div>

        {/* Hamburger */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <a href="tel:6374296147" style={{
            fontFamily:'Cinzel', fontSize:'clamp(7px,1vw,9px)', letterSpacing:'1.5px',
            color:'#f5c842', border:'1px solid rgba(245,200,66,.3)',
            padding:'8px 16px', transition:'all .3s', textTransform:'uppercase',
            display:'flex', alignItems:'center', gap:'5px',
          }}
          onMouseEnter={e=>{e.currentTarget.style.background='rgba(245,200,66,.08)'}}
          onMouseLeave={e=>{e.currentTarget.style.background='transparent'}}
          >📞 Order</a>
          <button
            onClick={() => setOpen(!open)}
            className="hamburger"
            style={{
              display:'none', flexDirection:'column', gap:'5px',
              padding:'8px', border:'1px solid rgba(200,134,10,.25)', borderRadius:'3px',
            }}
            aria-label="Menu"
          >
            {[0,1,2].map(i => (
              <span key={i} style={{
                display:'block', width:'20px', height:'1.5px',
                background:'linear-gradient(90deg,#c8860a,#f5c842)',
                borderRadius:'2px', transition:'all .32s',
                transform: open
                  ? i===0 ? 'rotate(45deg) translate(4.5px,4.5px)'
                  : i===1 ? 'scaleX(0) opacity(0)'
                  : 'rotate(-45deg) translate(4.5px,-4.5px)'
                  : 'none',
                opacity: open && i===1 ? 0 : 1,
              }}/>
            ))}
          </button>
        </div>
      </nav>

      {/* ── MOBILE OVERLAY ── */}
      <div ref={menuRef} style={{
        position:'fixed', inset:0, zIndex:190,
        background:'rgba(5,3,2,.97)',
        backdropFilter:'blur(24px)', WebkitBackdropFilter:'blur(24px)',
        display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center', gap:'4px',
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'all' : 'none',
        transition:'opacity .35s ease',
      }}>
        {/* ambient glow */}
        <div style={{
          position:'absolute', top:'30%', left:'50%', transform:'translate(-50%,-50%)',
          width:'280px', height:'280px',
          background:'radial-gradient(circle, rgba(200,134,10,.07) 0%, transparent 70%)',
          pointerEvents:'none',
        }}/>
        <div style={{ marginBottom:'36px', textAlign:'center' }}>
          <div style={{ fontFamily:'Cinzel', fontSize:'22px', fontWeight:700, letterSpacing:'5px',
            background:'linear-gradient(135deg,#c8860a,#f5c842)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          }}>HUNNYBI</div>
          <div style={{ fontFamily:'Cinzel', fontSize:'7px', letterSpacing:'3px', color:'rgba(200,134,10,.45)', marginTop:'4px' }}>
            PURE BY NATURE · PURE BY PROMISE
          </div>
        </div>
        {LINKS.map((l,i) => (
          <button key={l.id} className="m-link" onClick={() => go(l.id)} style={{
            fontFamily:'Cinzel', fontSize:'clamp(1.1rem,5vw,1.6rem)', letterSpacing:'.15em',
            color: active===l.id ? '#f5c842' : 'rgba(240,230,208,.6)',
            padding:'12px 48px', transition:'color .3s',
            borderBottom: active===l.id ? '1px solid rgba(245,200,66,.3)' : '1px solid transparent',
            opacity:0,
          }}>{l.label}</button>
        ))}
        <a href="tel:6374296147" style={{
          marginTop:'28px',
          fontFamily:'Cinzel', fontSize:'clamp(8px,2.5vw,10px)', letterSpacing:'2px',
          color:'#c8860a', opacity:.7, textTransform:'uppercase',
        }}>📞 6374296147</a>
      </div>
      
      {/* ── FLOATING CART BUTTON ── */}
      <a href="tel:6374296147" style={{
          position: 'fixed', bottom: '20px', right: '20px', zIndex: 300,
          background: 'linear-gradient(135deg,#c8860a,#f5c842)',
          color: '#050302', width: '50px', height: '50px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(245,200,66,.3)', textDecoration: 'none',
          fontSize: '24px', transition: 'transform 0.3s'
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
          🛒
      </a>

      {/* ── RESPONSIVE RULE ── */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-links { display: none !important; }
          .hamburger { display: flex !important; }
        }
        @media (min-width: 769px) {
          .hamburger { display: none !important; }
        }
      `}</style>
    </>
  )
}
