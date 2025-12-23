'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Suspense, useRef, useEffect, useState } from 'react'
import { ShapeRow } from '@/components/shapes'
import * as THREE from 'three'

function Frame({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Frame border */}
      <mesh>
        <boxGeometry args={[2, 2.6, 0.1]} />
        <meshStandardMaterial color="#78716c" />
      </mesh>
      {/* Inner fabric plane */}
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[1.6, 2.2]} />
        <meshStandardMaterial color="#d6d3d1" roughness={0.8} />
      </mesh>
    </group>
  )
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null)
  const [isPrefersReducedMotion, setIsPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setIsPrefersReducedMotion(mediaQuery.matches)

    const handler = (e: MediaQueryListEvent) => setIsPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    if (!groupRef.current || isPrefersReducedMotion) return

    let animationId: number
    const animate = () => {
      if (groupRef.current) {
        groupRef.current.rotation.y += 0.001
      }
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationId)
  }, [isPrefersReducedMotion])

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!isPrefersReducedMotion}
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />

      <ambientLight intensity={0.4} />
      <spotLight position={[5, 5, 5]} intensity={0.6} castShadow />
      <spotLight position={[-5, 5, 5]} intensity={0.4} />

      <group ref={groupRef}>
        <Frame position={[-2.5, 0, 0]} rotation={[0, 0.2, 0]} />
        <Frame position={[0, 0, 0]} rotation={[0, 0, 0]} />
        <Frame position={[2.5, 0, 0]} rotation={[0, -0.2, 0]} />
      </group>
    </>
  )
}

export default function HeroScene() {
  const [isWebGLSupported, setIsWebGLSupported] = useState(true)
  const [isPrefersReducedMotion, setIsPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    setIsWebGLSupported(!!gl)

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setIsPrefersReducedMotion(mediaQuery.matches)
  }, [])

  if (!isWebGLSupported || isPrefersReducedMotion) {
    return <HeroFallback />
  }

  return (
    <div className="relative h-[80vh] w-full">
      <Canvas shadows>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* Overlay content */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center text-white">
          <ShapeRow className="mb-6 justify-center opacity-80" />
          <h1 className="text-5xl font-bold tracking-tight drop-shadow-lg md:text-7xl">
            IBG Collection
          </h1>
          <p className="mt-4 text-lg drop-shadow-lg md:text-xl">
            Fashion preserved as future history.
          </p>
        </div>
      </div>
    </div>
  )
}

function HeroFallback() {
  return (
    <div className="grain relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-gradient-to-br from-stone-200 via-neutral-100 to-stone-100">
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <svg width="800" height="800" viewBox="0 0 200 200">
          <polygon points="100,40 160,140 40,140" fill="currentColor" />
          <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="60" y="60" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <div className="relative z-10 text-center">
        <ShapeRow className="mb-6 justify-center opacity-60" />
        <h1 className="text-5xl font-bold tracking-tight md:text-7xl">IBG Collection</h1>
        <p className="mt-4 text-lg text-muted-foreground md:text-xl">
          Fashion preserved as future history.
        </p>
      </div>
    </div>
  )
}
