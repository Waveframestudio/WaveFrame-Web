import { useEffect, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Float, MeshDistortMaterial, Sphere } from "@react-three/drei"
import * as THREE from "three"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useIsMobile } from "@/hooks/useIsMobile"

gsap.registerPlugin(ScrollTrigger)

function createSoftCircleTexture() {
  const size = 64
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)")
    gradient.addColorStop(0.35, "rgba(180, 240, 255, 0.65)")
    gradient.addColorStop(1, "rgba(61, 214, 245, 0)")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function FloatingParticles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const texture = useMemo(() => createSoftCircleTexture(), [])

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
      spd[i] = 0.15 + Math.random() * 0.35
    }
    return { positions: pos, speeds: spd }
  }, [count])

  useEffect(() => {
    return () => {
      texture.dispose()
    }
  }, [texture])

  useFrame((state, delta) => {
    const points = pointsRef.current
    if (!points) return
    const attr = points.geometry.attributes.position as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    const t = state.clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      arr[i3 + 1] += delta * speeds[i] * 0.35
      arr[i3] += Math.sin(t * 0.3 + i) * delta * 0.06
      if (arr[i3 + 1] > 5) {
        arr[i3 + 1] = -5
      }
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        color="#3dd6f5"
        size={0.14}
        sizeAttenuation
        transparent
        opacity={0.38}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function LavaBubble({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const initialScale = isMobile ? 1.55 : 2.35

  useEffect(() => {
    const group = groupRef.current
    if (!group) return

    const ctx = gsap.context(() => {
      const xOffset = isMobile ? 0.55 : 1.75

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#home-scroll-root",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      })

      // Empieza grande en Hero y se achica de forma gradual y sutil con el scroll
      tl.to(group.position, { x: -xOffset, y: -0.15, z: -1.3, duration: 1, ease: "sine.inOut" }, 0)
        .to(group.scale, { x: initialScale * 0.86, y: initialScale * 0.86, z: initialScale * 0.86, duration: 1, ease: "sine.inOut" }, 0)

        .to(group.position, { x: xOffset * 0.85, y: 0.15, z: -1.4, duration: 1, ease: "sine.inOut" }, 1)
        .to(group.scale, { x: initialScale * 0.76, y: initialScale * 0.76, z: initialScale * 0.76, duration: 1, ease: "sine.inOut" }, 1)

        .to(group.position, { x: -xOffset * 0.75, y: 0.1, z: -1.4, duration: 1, ease: "sine.inOut" }, 2)
        .to(group.scale, { x: initialScale * 0.68, y: initialScale * 0.68, z: initialScale * 0.68, duration: 1, ease: "sine.inOut" }, 2)

        .to(group.position, { x: 0, y: -0.25, z: -1.6, duration: 1, ease: "sine.inOut" }, 3)
        .to(group.scale, { x: initialScale * 0.60, y: initialScale * 0.60, z: initialScale * 0.60, duration: 1, ease: "sine.inOut" }, 3)

        .to(group.position, { x: 0, y: 0, z: -1.5, duration: 1, ease: "sine.inOut" }, 4)
        .to(group.scale, { x: initialScale * 0.58, y: initialScale * 0.58, z: initialScale * 0.58, duration: 1, ease: "sine.inOut" }, 4)
    })

    return () => ctx.revert()
  }, [isMobile, initialScale])

  return (
    <group ref={groupRef} position={[0, 0, -1.2]} scale={initialScale}>
      <Float speed={3.5} rotationIntensity={1.6} floatIntensity={1.6}>
        <Sphere args={[1.5, 48, 48]}>
          <MeshDistortMaterial
            color="#3dd6f5"
            speed={2}
            distort={0.58}
            roughness={0}
            metalness={1}
            transparent
            opacity={0.22}
          />
        </Sphere>
      </Float>
    </group>
  )
}

export function ScrollBubbleScene({ onReady }: { onReady?: () => void }) {
  const isMobile = useIsMobile()

  return (
    <Canvas
      camera={{ position: [0, 0, 5] }}
      dpr={[1, 1.5]}
      gl={{ powerPreference: "high-performance", antialias: true, alpha: true }}
      onCreated={() => {
        if (onReady) {
          requestAnimationFrame(() => onReady())
        }
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <FloatingParticles count={isMobile ? 45 : 85} />
      <LavaBubble isMobile={isMobile} />
      <Environment preset="night" />
    </Canvas>
  )
}
