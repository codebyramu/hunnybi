import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const numBees = 10;

export default function FloatingBees() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const bees = containerRef.current.children;
    const bounds = { w: window.innerWidth, h: window.innerHeight };

    const ctx = gsap.context(() => {
      Array.from(bees).forEach((bee) => {
        // Init position
        gsap.set(bee, {
          x: Math.random() * bounds.w,
          y: Math.random() * bounds.h,
          scaleX: Math.random() > 0.5 ? 1 : -1
        });

        // Continuous organic flight path
        const fly = () => {
          const targetX = Math.random() * bounds.w;
          const targetY = Math.random() * bounds.h;
          
          const curX = gsap.getProperty(bee, "x") || 0;
          const curY = gsap.getProperty(bee, "y") || 0;
          
          const dx = targetX - curX;
          const dy = targetY - curY;
          // Calculate angle so bee faces direction of travel
          let angle = Math.atan2(dy, dx) * (180 / Math.PI);
          // If flipped on X, adjust angle
          const currentScaleX = gsap.getProperty(bee, "scaleX");
          if (currentScaleX === -1) {
             angle += 180;
          }

          const dist = Math.sqrt(dx*dx + dy*dy);
          const duration = dist / (bounds.w * 0.1); // Constant speed roughly

          gsap.to(bee, {
            x: targetX,
            y: targetY,
            rotation: angle,
            duration: Math.max(5, duration),
            ease: "sine.inOut",
            onComplete: fly,
          });
        };

        // Start flying
        setTimeout(fly, Math.random() * 2000);

        // Continuous wobble for buzz effect
        gsap.to(bee.querySelector('.bee-wobble'), {
          y: "-=8",
          rotation: "random(-15, 15)",
          duration: "random(0.3, 0.8)",
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut"
        });
      });
    });

    const handleResize = () => {
      bounds.w = window.innerWidth;
      bounds.h = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 105, overflow: 'hidden' }}>
      {Array.from({ length: numBees }).map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: `${14 + Math.random() * 12}px`,
          height: `${14 + Math.random() * 12}px`,
          opacity: 0.5 + Math.random() * 0.4,
        }}>
          {/* Inner wobble for bee buzz */}
          <div className="bee-wobble" style={{ width: '100%', height: '100%' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#f5c842" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" 
                 style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 0 4px rgba(245,200,66,0.6))' }}>
              {/* Simple bee body */}
              <path d="M12 12m-6 0a6 4 0 1 0 12 0a6 4 0 1 0 -12 0" fill="#c8860a" stroke="none"/>
              <path d="M8 12l8 0" stroke="#050302" strokeWidth="2"/>
              <path d="M10 10l4 0" stroke="#050302" strokeWidth="2"/>
              <path d="M10 14l4 0" stroke="#050302" strokeWidth="2"/>
              {/* Blurred fast wings */}
              <path d="M12 8c-3 -5 -8 -4 -6 1c1 2 4 3 6 1" fill="rgba(240,230,208,0.7)" stroke="none" />
              <path d="M12 8c3 -5 8 -4 6 1c-1 2 -4 3 -6 1" fill="rgba(240,230,208,0.7)" stroke="none" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  )
}
