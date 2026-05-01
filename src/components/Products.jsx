import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrubTilt, useFadeReveal } from '../utils/scrollFX'
gsap.registerPlugin(ScrollTrigger)

const products = [
  {
    name: 'Nuts & Honey',
    sub: 'Signature Blend',
    price: '₹20',
    desc: 'Raw wildflower honey with premium almonds, cashews & walnuts. Nature\'s most powerful energy snack.',
    tags: ['100% Pure','No Added Sugar','Rich in Nutrients'],
    featured: false,
    accent: '#c8860a',
    image: '/images/nuts_honey_premium.jpg'
  },
  {
    name: 'Raw Honey',
    sub: 'Pure Wildflower',
    price: '₹20',
    desc: 'Straight from wild hives — unprocessed, alive with enzymes, antioxidants and the essence of wildflowers.',
    tags: ['Unfiltered','Boosts Immunity','Natural Enzymes'],
    featured: true,
    accent: '#f5c842',
    image: '/images/product2.png'
  },
  {
    name: 'Honey Gift Box',
    sub: 'Premium Edition',
    price: '₹20',
    desc: 'Curated raw honey with a premium nut selection. Beautifully packaged — the perfect gift.',
    tags: ['Gift Ready','Premium Nuts','Powerful Energy'],
    featured: false,
    accent: '#d4940f',
    image: '/images/product3.png'
  },
]

function ProductCard({ p, index }) {
  const rotX = 30 + (index % 2 === 0 ? 15 : -10);
  const rotY = index === 0 ? -20 : index === 1 ? 0 : 20;
  const z = -100 - (index * 20);
  const tiltRef = useScrubTilt(rotX, rotY, z)
  
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    
    gsap.to(card, {
      rotationX: rotateX,
      rotationY: rotateY,
      y: -8,
      scale: 1.02,
      boxShadow: '0 24px 48px rgba(245,200,66,0.2)',
      duration: 1.2,
      ease: 'power3.out'
    });
  }

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotationX: 0,
      rotationY: 0,
      y: 0,
      scale: 1,
      boxShadow: p.featured ? '0 0 60px rgba(245,200,66,.1)' : 'none',
      duration: 1.8,
      ease: 'power3.out'
    });
  }

  return (
    <div ref={tiltRef} style={{ height: '100%', perspective: '1500px' }}>
      <div 
        className="card" 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative', overflow: 'hidden',
          borderTop: `2px solid ${p.accent}`,
          display: 'flex', flexDirection: 'column',
          padding: 0,
          height: '100%',
          ...(p.featured ? { boxShadow: '0 0 60px rgba(245,200,66,.1)' } : {}),
        }}
      >
        <div style={{ position: 'relative', height: '200px', overflow: 'hidden', pointerEvents: 'none' }}>
          <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(14,8,1,.9) 0%, transparent 100%)' }} />
          {/* Featured badge */}
          {p.featured && (
            <div style={{
              position: 'absolute', top: 14, right: 14,
              fontFamily: 'Cinzel', fontSize: 'clamp(6px,1vw,7px)', letterSpacing: '2px',
              background: 'linear-gradient(135deg,#c8860a,#f5c842)', color: '#050302',
              padding: '3px 8px', textTransform: 'uppercase', fontWeight: 700,
            }}>★ Best Seller</div>
          )}
        </div>

        <div style={{ padding: 'clamp(20px,3vw,36px) clamp(16px,2.5vw,28px)', flex: 1, display: 'flex', flexDirection: 'column', pointerEvents: 'none' }}>
          {/* Glow orb */}
          <div style={{
            position: 'absolute', top: 170, right: -30, width: 140, height: 140,
            background: `radial-gradient(circle, ${p.accent}22 0%, transparent 70%)`,
            borderRadius: '50%', pointerEvents: 'none',
          }} />

          <div style={{
            fontFamily: 'Cinzel', fontSize: 'clamp(7px,1vw,8px)', letterSpacing: '3px',
            color: p.accent, textTransform: 'uppercase', marginBottom: '12px',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <span style={{ display: 'inline-block', width: 14, height: 1, background: p.accent, flexShrink: 0 }} />
            {p.sub}
          </div>

          <h3 style={{
            fontFamily: 'Cinzel', fontWeight: 400,
            fontSize: 'clamp(1.2rem,2.5vw,1.8rem)',
            color: '#f0e6d0', marginBottom: '12px', lineHeight: 1.2,
          }}>{p.name}</h3>

          <p className="t-body" style={{ flex: 1, marginBottom: '20px' }}>{p.desc}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '24px' }}>
            {p.tags.map(t => <span key={t} className="tag" style={{ borderColor: `${p.accent}44`, color: p.accent }}>{t}</span>)}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', pointerEvents: 'auto' }}>
            <div>
              <span style={{
                fontFamily: 'Cinzel', fontSize: 'clamp(1.4rem,2.5vw,2rem)', fontWeight: 300,
                background: `linear-gradient(135deg,${p.accent},#f5c842)`,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>{p.price}</span>
              <span style={{ fontFamily: 'Cormorant Garamond', fontSize: '.85rem', color: '#6a5a45', marginLeft: '5px' }}>/ piece</span>
            </div>
            <button className="btn btn-gold"
              style={{ fontSize: 'clamp(7px,1vw,9px)', padding: 'clamp(9px,1.5vw,12px) clamp(14px,2vw,22px)' }}
              onClick={() => window.location.href = 'tel:6374296147'}
            >Order →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const headRef = useFadeReveal(0) // Fixed to fade instead of tilt
  const infoStripRef = useFadeReveal(0)

  return (
    <section id="products" className="section" style={{ alignItems: 'flex-start' }}>
      <div className="hex-bg" />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'url(/images/honeycomb.png)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: .03, filter: 'saturate(0)',
      }} />

      <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={headRef} style={{ marginBottom: 'clamp(28px,5vh,60px)' }}>
          <div className="t-label" style={{ marginBottom: '14px' }}>Our Collection</div>
          <h2 className="t-h2" style={{ marginBottom: '12px' }}>
            <span style={{ display: 'block' }}>Nature's Finest,</span>
            <strong style={{
              fontFamily: 'Cinzel', fontWeight: 600,
              fontSize: 'clamp(1.5rem,3.5vw,3.2rem)',
              background: 'linear-gradient(135deg,#c8860a,#f5c842)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Delivered Pure.</strong>
          </h2>
          <div className="divider" />
          <p className="t-body" style={{ maxWidth: '500px' }}>
            Every product is raw, unprocessed, packed with nature's goodness.
            One piece at ₹20 — premium honey for everyone.
          </p>
        </div>

        <div className="grid-3">
          {products.map((p, i) => <ProductCard key={p.name} p={p} index={i} />)}
        </div>

        {/* Info strip */}
        <div ref={infoStripRef} style={{
          display: 'flex', flexWrap: 'wrap', gap: 'clamp(12px,2vw,24px)',
          justifyContent: 'center', marginTop: 'clamp(28px,4vh,48px)',
          paddingTop: 'clamp(16px,2.5vh,24px)',
          borderTop: '1px solid rgba(200,134,10,.1)',
        }}>
          {[['🚚','Safe Delivery'],['🐝','Sustainably Harvested'],['🌿','100% Natural'],['📞','6374296147']].map(([icon, txt]) => (
            <div key={txt} style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              fontFamily: 'Cinzel', fontSize: 'clamp(6px,1vw,8px)',
              letterSpacing: '1.5px', color: '#6a5a45', textTransform: 'uppercase',
            }}>
              <span style={{ fontSize: 'clamp(12px,1.5vw,14px)' }}>{icon}</span> {txt}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
