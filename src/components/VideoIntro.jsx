import { useEffect, useRef, useState } from 'react'

export default function VideoIntro({ onComplete }) {
  const videoRef = useRef()
  const [fading, setFading] = useState(false)
  const videoSrc = '/videos/landingvideo/Animate_exactly_from_the_provided_202605011743.mp4'

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleTimeUpdate = () => {
      const remaining = video.duration - video.currentTime
      if (remaining <= 1.5 && !fading) {
        setFading(true)
        setTimeout(onComplete, 1400)
      }
    }

    const handleEnded = () => {
      setFading(true)
      setTimeout(onComplete, 1400)
    }

    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('ended', handleEnded)
    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('ended', handleEnded)
    }
  }, [fading, onComplete])

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: '#000',
      opacity: fading ? 0 : 1,
      transition: 'opacity 1.4s cubic-bezier(0.4,0,0.2,1)',
      pointerEvents: fading ? 'none' : 'all'
    }}>
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        playsInline
        muted // added muted so it plays automatically on most browsers without interaction
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {/* Skip button */}
      <button
        onClick={() => { setFading(true); setTimeout(onComplete, 1400) }}
        style={{
          position: 'absolute', bottom: 40, right: 40,
          background: 'transparent',
          border: '1px solid rgba(245,200,66,0.4)',
          color: 'rgba(245,200,66,0.7)',
          fontFamily: 'Cinzel, serif',
          fontSize: '11px',
          letterSpacing: '3px',
          padding: '10px 20px',
          cursor: 'pointer',
          textTransform: 'uppercase',
          transition: 'all 0.3s'
        }}
        onMouseEnter={e => e.target.style.borderColor = '#f5c842'}
        onMouseLeave={e => e.target.style.borderColor = 'rgba(245,200,66,0.4)'}
      >
        Skip ›
      </button>
    </div>
  )
}
