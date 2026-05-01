import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrubTilt, useFadeReveal } from '../utils/scrollFX'
gsap.registerPlugin(ScrollTrigger)

/* ─────────────────────────── STORY ─────────────────────────── */
export function Story() {
  const headRef = useFadeReveal(0)
  const imgRef  = useFadeReveal(0.2)
  const statsRef = useFadeReveal(0.1)

  return (
    <section id="story" className="section" style={{ background: 'rgba(8,5,1,.3)' }}>
      <div className="hex-bg" />
      <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 'clamp(32px,5vw,72px)', alignItems: 'center' }}>

          {/* Text */}
          <div ref={headRef}>
            <div className="t-label" style={{ marginBottom: '14px' }}>Our Story</div>
            <h2 className="t-h2" style={{ marginBottom: '0' }}>
              Born from the<br /><strong>Wild Hive.</strong>
            </h2>
            <div className="divider" />
            <p className="t-body" style={{ marginBottom: '16px' }}>
              Hunnybi was born from a simple belief — that the finest things in nature should remain untouched. Our journey began in the meadows of rural India, where ancient beekeeping traditions meet modern demand for authenticity.
            </p>
            <p className="t-body">
              Every drop travels directly from wildflower meadows to your hands — raw, unfiltered, alive with enzymes and the whispered secrets of a thousand flowers.
            </p>
            <div ref={statsRef} className="grid-3" style={{ marginTop: 'clamp(24px,4vh,40px)', gridTemplateColumns: 'repeat(3,1fr)' }}>
              {[['100%','Pure Natural'],['0g','Added Sugar'],['∞','Goodness']].map(([v,l]) => (
                <div key={l}>
                  <div style={{
                    fontFamily: 'Cinzel', fontSize: 'clamp(1.2rem,2.5vw,2rem)', fontWeight: 300,
                    background: 'linear-gradient(135deg,#c8860a,#f5c842)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    marginBottom: '4px',
                  }}>{v}</div>
                  <div style={{ fontFamily: 'Cinzel', fontSize: 'clamp(6px,.9vw,7px)', letterSpacing: '2px', color: '#6a5a45', textTransform: 'uppercase' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div ref={imgRef}>
              <div style={{ position: 'relative', overflow: 'hidden', borderTop: '2px solid rgba(200,134,10,.3)', border: '1px solid rgba(200,134,10,.15)' }}>
                <img src="/images/nuts_honey_premium.jpg" alt="Pure honey" style={{
                  width: '100%', height: 'clamp(240px,40vh,480px)', objectFit: 'cover',
                  opacity: .9, filter: 'contrast(1.1) saturate(1.2)',
                  display: 'block',
                }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(5,3,2,.85) 0%,transparent 50%)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', bottom: 'clamp(14px,2.5vw,24px)', left: 'clamp(14px,2.5vw,24px)' }}>
                  <div style={{ fontFamily: 'Cinzel', fontSize: 'clamp(8px,1.3vw,11px)', letterSpacing: '3px', color: '#f5c842', marginBottom: '4px' }}>RAW · PURE · UNFILTERED</div>
                  <div style={{ fontFamily: 'Cormorant Garamond', fontSize: 'clamp(.8rem,1.4vw,.95rem)', color: 'rgba(240,230,208,.65)' }}>Since nature perfected it</div>
                </div>
              </div>
              {/* Honey drip decorations */}
              {[{right:28,h:60,c:'#c8860a'},{right:44,h:38,c:'#f5c842',d:.5}].map((dr,i) => (
                <div key={i} style={{
                  position: 'absolute', top: -10, right: dr.right, width: 2.5,
                  height: dr.h, borderRadius: '0 0 3px 3px',
                  background: `linear-gradient(to bottom, ${dr.c}, transparent)`,
                  animationDelay: dr.d ? `${dr.d}s` : '0s',
                }} />
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── ABOUT ─────────────────────────── */
function FeatureCard({ f, index }) {
  const rotX = 30 + (index % 2 === 0 ? 10 : -5);
  const rotY = index % 2 === 0 ? -15 : 15;
  const z = -80 - (index * 15);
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
      boxShadow: '0 24px 48px rgba(245,200,66,0.15)',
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
      boxShadow: 'none',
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
        style={{ height: '100%' }}
      >
        <div style={{ fontSize: 'clamp(1.4rem,3vw,2rem)', marginBottom: '14px', pointerEvents: 'none' }}>{f.icon}</div>
        <h3 style={{ fontFamily: 'Cinzel', fontSize: 'clamp(.7rem,1.2vw,.85rem)', color: '#f5c842', letterSpacing: '1px', marginBottom: '10px', textTransform: 'uppercase', pointerEvents: 'none' }}>{f.title}</h3>
        <p className="t-body" style={{ fontSize: 'clamp(.85rem,1.4vw,1rem)', pointerEvents: 'none' }}>{f.desc}</p>
      </div>
    </div>
  )
}

export function About() {
  const headRef = useFadeReveal(0)

  const features = [
    { icon:'🌿', title:'Raw & Unfiltered', desc:'Never heated, never processed. Pure as nature intended, with all enzymes intact.' },
    { icon:'🐝', title:'Bee-Friendly',     desc:'Sustainable harvesting that respects our bee colonies and their natural habitat.' },
    { icon:'🌰', title:'Premium Nuts',     desc:'Hand-selected almonds, cashews & walnuts from trusted quality farms.' },
    { icon:'🛡️', title:'Zero Additives',  desc:'No preservatives, no artificial flavors, no hidden sugars. Zero compromises.' },
  ]
  return (
    <section id="about" className="section">
      <div className="hex-bg" />
      <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={headRef} style={{ marginBottom: 'clamp(28px,5vh,56px)' }}>
          <div className="t-label" style={{ marginBottom: '14px' }}>Why Hunnybi</div>
          <h2 className="t-h2">The <strong>Promise</strong><br />Behind Every Jar.</h2>
          <div className="divider" />
        </div>
        <div className="grid-4">
          {features.map((f, i) => <FeatureCard key={f.title} f={f} index={i} />)}
        </div>
      </div>
    </section>
  )
}


/* ─────────────────────────── REVIEWS ───────────────────────── */
function ReviewCard({ r, index }) {
  const rotX = 35;
  const rotY = index === 0 ? -25 : index === 1 ? 5 : 25;
  const z = -120;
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
      boxShadow: '0 24px 48px rgba(245,200,66,0.15)',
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
      boxShadow: 'none',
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
        style={{ borderTop: '2px solid rgba(245,200,66,.2)', height: '100%' }}
      >
        <div style={{ color: '#f5c842', fontSize: 'clamp(10px,1.5vw,14px)', letterSpacing: '3px', marginBottom: '14px', pointerEvents: 'none' }}>{'★'.repeat(r.stars)}</div>
        <p style={{ fontFamily: 'IM Fell English, serif', fontStyle: 'italic', fontSize: 'clamp(.88rem,1.5vw,1.04rem)', color: '#f0e6d0', lineHeight: 1.85, marginBottom: '20px', pointerEvents: 'none' }}>
            "{r.text}"
        </p>
        <div style={{ borderTop: '1px solid rgba(200,134,10,.15)', paddingTop: '12px', pointerEvents: 'none' }}>
            <div style={{ fontFamily: 'Cinzel', fontSize: 'clamp(7px,1.1vw,9px)', letterSpacing: '2px', color: '#c8860a', textTransform: 'uppercase' }}>{r.name}</div>
            <div style={{ fontFamily: 'Cormorant Garamond', fontSize: 'clamp(.78rem,1.2vw,.9rem)', color: '#5a4a38', marginTop: '2px' }}>{r.city}</div>
        </div>
      </div>
    </div>
  )
}

export function Reviews() {
  const headRef = useFadeReveal(0)

  const reviews = [
    { name:'Priya M.',  city:'Chennai',   text:'The best honey I\'ve ever tasted. You can literally smell the wildflowers. Nothing artificial about it.', stars:5 },
    { name:'Arjun K.',  city:'Bangalore', text:'Got the Nuts & Honey pack. Absolutely addictive. The honey coating on the nuts is insane at ₹20!', stars:5 },
    { name:'Meera S.',  city:'Hyderabad', text:'Pure, rich, dark honey. Exactly what raw honey should taste like. My kids absolutely love it.', stars:5 },
  ]
  return (
    <section id="reviews" className="section" style={{ background: 'rgba(8,5,1,.3)' }}>
      <div className="hex-bg" />
      <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={headRef} style={{ marginBottom: 'clamp(28px,5vh,52px)' }}>
          <div className="t-label" style={{ marginBottom: '14px' }}>Testimonials</div>
          <h2 className="t-h2">Words from Our <strong>Hive.</strong></h2>
          <div className="divider" />
        </div>
        <div className="grid-3">
          {reviews.map((r, i) => <ReviewCard key={r.name} r={r} index={i} />)}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── CONTACT ───────────────────────── */
export function Contact() {
  const headRef = useFadeReveal(0)
  const formRef = useFadeReveal(0.2) 
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const upd = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  return (
    <section id="contact" className="section">
      <div className="hex-bg" />
      <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={headRef}>
          <div className="t-label" style={{ marginBottom: '14px' }}>Get In Touch</div>
          <h2 className="t-h2">Taste the <strong>Difference.</strong></h2>
          <div className="divider" />

          {/* Contact info */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(10px,2vw,18px)', marginBottom: 'clamp(24px,4vh,40px)' }}>
            {[
              ['📞','6374296147 / 7418777877','tel:6374296147'],
              ['📍','Chennai, Tamil Nadu','#'],
            ].map(([icon,txt,href]) => (
              <a key={txt} href={href} style={{
                display: 'flex', alignItems: 'center', gap: '9px',
                background: 'rgba(14,8,1,.65)',
                border: '1px solid rgba(200,134,10,.18)',
                padding: 'clamp(9px,1.4vw,12px) clamp(12px,2vw,18px)',
                transition: 'border-color .3s, transform 0.3s, box-shadow 0.3s',
                fontFamily: 'Cinzel', fontSize: 'clamp(6px,1vw,8px)',
                letterSpacing: '1.5px', color: '#c9b99a', textTransform: 'uppercase',
              }}
              onMouseEnter={e=>{
                  e.currentTarget.style.borderColor='rgba(245,200,66,.35)';
                  e.currentTarget.style.transform='translateY(-4px)';
                  e.currentTarget.style.boxShadow='0 8px 24px rgba(200,134,10,.1)';
              }}
              onMouseLeave={e=>{
                  e.currentTarget.style.borderColor='rgba(200,134,10,.18)';
                  e.currentTarget.style.transform='translateY(0)';
                  e.currentTarget.style.boxShadow='none';
              }}
              >
                <span style={{ fontSize: 'clamp(13px,1.8vw,16px)' }}>{icon}</span> {txt}
              </a>
            ))}
          </div>

          <div ref={formRef} style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[{ph:'Your Name',k:'name',t:'text'},{ph:'Your Email',k:'email',t:'email'}].map(f => (
            <input key={f.k} type={f.t} placeholder={f.ph} className="h-input"
                value={form[f.k]} onChange={upd(f.k)} />
            ))}
            <textarea placeholder="Your Message" className="h-input"
            rows={5} style={{ resize: 'vertical', minHeight: '110px' }}
            value={form.message} onChange={upd('message')} />
            <button className="btn btn-gold"
            style={{ alignSelf: 'flex-start', fontSize: 'clamp(7px,1.1vw,10px)' }}
            onClick={() => setSent(true)}>
            {sent ? '✓ Message Sent!' : 'Send Message →'}
            </button>
          </div>

          {/* Footer */}
          <div style={{
            marginTop: 'clamp(40px,7vh,72px)', paddingTop: '20px',
            borderTop: '1px solid rgba(200,134,10,.12)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px',
          }}>
            <div>
              <div style={{ fontFamily: 'Cinzel', fontSize: 'clamp(12px,1.8vw,16px)', letterSpacing: '4px', color: '#c8860a', fontWeight: 600, marginBottom: '4px' }}>HUNNYBI</div>
              <div style={{ fontFamily: 'Cinzel', fontSize: 'clamp(5px,.8vw,7px)', letterSpacing: '2px', color: 'rgba(200,134,10,.4)', textTransform: 'uppercase' }}>Pure by Nature · Pure by Promise</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'Cinzel', fontSize: 'clamp(5px,.8vw,7px)', letterSpacing: '1.5px', color: '#3a2a18' }}>© 2026 · All Rights Reserved</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
