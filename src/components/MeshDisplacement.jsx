import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function HoneyShader({ mouse, touch }) {
  const mesh = useRef()
  const { viewport } = useThree()
  const isMobile = window.innerWidth < 768

  const uniforms = useMemo(() => ({
    uTime:   { value: 0 },
    uMouse:  { value: new THREE.Vector2(0, 0) },
    uC1: { value: new THREE.Color('#050302') },
    uC2: { value: new THREE.Color('#0d0902') },
    uC3: { value: new THREE.Color('#180a01') },
    uCH: { value: new THREE.Color('#c8860a') },
    uCG: { value: new THREE.Color('#f5c842') },
  }), [])

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.getElapsedTime()
    const t = touch.current.lengthSq() > 0.01 ? touch.current : mouse.current
    uniforms.uMouse.value.lerp(t, 0.04)
  })

  const vert = `
    uniform float uTime; uniform vec2 uMouse;
    varying vec2 vUv; varying float vD;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); }
    float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1)),f.x),f.y); }
    float fbm(vec2 p){ float v=0.,a=.5; for(int i=0;i<4;i++){v+=a*n(p+uTime*.06);p*=2.1;a*=.5;} return v; }
    void main(){
      vUv=uv;
      float md=distance(uv,uMouse*.5+.5);
      float rip=exp(-md*7.)*sin(md*18.-uTime*3.)*.2;
      float b=fbm(uv*2.5);
      float b2=fbm(uv*1.8+b);
      vD=b2*.7+rip;
      vec3 pos=position; pos.z+=vD*.45;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
    }
  `
  const frag = `
    uniform float uTime; uniform vec3 uC1,uC2,uC3,uCH,uCG;
    varying vec2 vUv; varying float vD;
    void main(){
      vec3 c=mix(uC1,uC2,vUv.y);
      c=mix(c,uC3,smoothstep(.3,.7,vD));
      c=mix(c,uCH*.25,smoothstep(.55,.8,vD)*.6);
      c+=uCG*smoothstep(.72,.9,vD)*.1;
      float glow=exp(-distance(vUv,vec2(.5,.1))*4.)*.1;
      c+=uCG*glow;
      float vig=smoothstep(.5,1.5,distance(vUv,vec2(.5)));
      c*=1.-vig*.4;
      gl_FragColor=vec4(c,1.);
    }
  `

  return (
    <mesh ref={mesh} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, isMobile ? 48 : 80, isMobile ? 48 : 80]} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
    </mesh>
  )
}

export default function MeshDisplacement() {
  const mouse = useRef(new THREE.Vector2(0, 0))
  const touch = useRef(new THREE.Vector2(0, 0))

  useEffect(() => {
    const onMouse = (e) => mouse.current.set(
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1
    )
    const onTouch = (e) => {
      if (!e.touches[0]) return
      touch.current.set(
        (e.touches[0].clientX / window.innerWidth) * 2 - 1,
        -(e.touches[0].clientY / window.innerHeight) * 2 + 1
      )
    }
    const onEnd = () => touch.current.set(0, 0)
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('touchend', onEnd)
    return () => {
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchend', onEnd)
    }
  }, [])

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 1], fov: 75 }}
        gl={{ antialias: false, alpha: false, powerPreference: 'low-power' }}
        dpr={Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5)}
      >
        <HoneyShader mouse={mouse} touch={touch} />
      </Canvas>
    </div>
  )
}
