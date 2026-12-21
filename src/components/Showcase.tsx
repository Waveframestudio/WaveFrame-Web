import { useEffect, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Environment, Lightformer } from "@react-three/drei"
import * as THREE from "three"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLanguage } from "@/lib/LanguageContext"
import { useWebGLSupport, WebGLErrorBoundary } from "@/lib/webgl"
import { useInView } from "@/hooks/useInView"

gsap.registerPlugin(ScrollTrigger)

function CssCubeFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-36 h-36" style={{ perspective: "600px" }}>
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d", animation: "float 7s ease-in-out infinite, spin 12s linear infinite" }}>
          {[
            { transform: "translateZ(72px)", bg: "oklch(0.74 0.18 195 / 0.3)" },
            { transform: "translateZ(-72px) rotateY(180deg)", bg: "oklch(0.74 0.18 195 / 0.2)" },
            { transform: "rotateY(90deg) translateZ(72px)", bg: "oklch(0.65 0.2 260 / 0.3)" },
            { transform: "rotateY(-90deg) translateZ(72px)", bg: "oklch(0.65 0.2 260 / 0.2)" },
            { transform: "rotateX(90deg) translateZ(72px)", bg: "oklch(0.7 0.18 195 / 0.25)" },
            { transform: "rotateX(-90deg) translateZ(72px)", bg: "oklch(0.7 0.18 195 / 0.15)" },
          ].map((face, i) => (
            <div key={i} className="absolute inset-0 border border-primary/40" style={{ transform: face.transform, background: face.bg }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ShowcaseCube() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.25
    groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.15
  })
  return (
    <group ref={groupRef}>
      {[...Array(3)].map((_, i) => (
        <mesh key={i} rotation={[i * Math.PI / 3, i * Math.PI / 4, 0]} scale={1.4 - i * 0.25}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={i === 0 ? "#3dd6f5" : i === 1 ? "#6040ff" : "#00e8d0"}
            emissive={i === 0 ? "#0a9db8" : i === 1 ? "#3020aa" : "#009970"}
            emissiveIntensity={0.4}
            metalness={0.95}
            roughness={0.05}
            wireframe={i > 0}
            transparent
            opacity={i === 0 ? 0.7 : 0.4}
          />
        </mesh>
      ))}
      {[
        [0.8, 0.8, 0.8], [-0.8, 0.8, 0.8], [0.8, -0.8, 0.8], [-0.8, -0.8, 0.8],
        [0.8, 0.8, -0.8], [-0.8, 0.8, -0.8], [0.8, -0.8, -0.8], [-0.8, -0.8, -0.8],
      ].map((pos, i) => (
        <mesh key={`s${i}`} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial color="#3dd6f5" />
        </mesh>
      ))}
    </group>
  )
}

export function Showcase() {
  const { language } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const webgl = useWebGLSupport()
  const { ref: canvasInViewRef, inView, hasEntered } = useInView("250px")

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, { opacity: 0, y: 32 }, {
        opacity: 1, y: 0, duration: 0.75, ease: "power3.out",
        scrollTrigger: { trigger: textRef.current, start: "top 80%" },
      })
      gsap.fromTo(visualRef.current, { opacity: 0, y: 32 }, {
        opacity: 1, y: 0, duration: 0.75, ease: "power3.out",
        scrollTrigger: { trigger: visualRef.current, start: "top 80%" },
      })
      gsap.fromTo(
        ".showcase-cube-parallax",
        { scale: 0.92, y: 24 },
        {
          scale: 1.04,
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      )
      gsap.fromTo(".showcase-stat", { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.08,
        scrollTrigger: { trigger: ".showcase-stats", start: "top 85%" },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="showcase" className="relative py-24 md:py-36 overflow-hidden border-b border-white/[0.06] scroll-mt-24">
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        <div ref={textRef} className="space-y-8 opacity-0">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-primary">
              02 / {language === 'es' ? 'Sistemas & Automatización' : 'Systems & Automation'}
            </span>
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-[-0.03em] leading-[0.95]">
            <span className="text-white block">{language === 'es' ? 'Sistemas de Alta Eficiencia' : 'High-Efficiency Systems'}</span>
            <span className="text-gradient block">{language === 'es' ? 'Personales e Industriales.' : 'Personal & Industrial.'}</span>
          </h2>
          <p className="text-white/55 leading-relaxed text-base md:text-lg">
            {language === 'es' 
              ? 'Diseñamos e implementamos arquitecturas de software enfocadas en optimizar operaciones, eliminar cuellos de botella y multiplicar la productividad en PyMEs y empresas.' 
              : 'We design and implement software architectures focused on optimizing operations, eliminating bottlenecks, and multiplying productivity across SMEs and enterprises.'}
          </p>
          <div className="border-t border-white/10">
            {[
              { 
                code: "01",
                title: language === 'es' ? "Automatización de Procesos Críticos" : "Critical Process Automation", 
                desc: language === 'es' ? "Flujos de trabajo inteligentes que reducen tiempos operativos y eliminan errores humanos." : "Intelligent workflows that reduce operational time and eliminate human errors." 
              },
              { 
                code: "02",
                title: language === 'es' ? "Sistemas Industriales & ERP/CRM A Medida" : "Industrial Systems & Custom ERP/CRM", 
                desc: language === 'es' ? "Plataformas robustas conectadas en tiempo real para control total de planta y negocio." : "Robust real-time connected platforms for total plant and business control." 
              },
              { 
                code: "03",
                title: language === 'es' ? "Eficiencia Personal & Empresarial" : "Personal & Enterprise Efficiency", 
                desc: language === 'es' ? "Herramientas hechas a la medida exacta de las necesidades de tu equipo para escalar." : "Tools custom-built to match your team's exact needs to scale effortlessly." 
              },
            ].map((item) => (
              <div key={item.code} className="flex gap-4 py-5 border-b border-white/10 group">
                <span className="font-mono text-xs text-primary pt-0.5">{item.code}</span>
                <div>
                  <div className="text-sm font-bold text-white group-hover:text-primary transition-colors mb-1">{item.title}</div>
                  <div className="text-xs md:text-sm text-white/50 leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div ref={visualRef} className="opacity-0 space-y-8">
          <div className="showcase-cube-parallax relative aspect-square w-full max-w-md mx-auto">
            <div ref={canvasInViewRef} className="relative w-full h-full min-h-[360px] rounded-2xl overflow-hidden border border-white/10 bg-[#080e18] flex items-center justify-center">
              {webgl && hasEntered ? (
                <WebGLErrorBoundary fallback={<CssCubeFallback />}>
                  <Canvas 
                    frameloop={inView ? "always" : "never"}
                    camera={{ position: [0, 0, 4], fov: 50 }} 
                    gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }} 
                    dpr={[1, 1.5]}
                    className="w-full h-full absolute inset-0"
                  >
                    <ambientLight intensity={0.3} />
                    <pointLight position={[3, 3, 3]} color="#3dd6f5" intensity={3} />
                    <pointLight position={[-3, -3, 2]} color="#6040ff" intensity={2} />
                    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
                      <ShowcaseCube />
                    </Float>
                    <Environment resolution={128} frames={1}>
                      <Lightformer form="rect" intensity={1.8} color="#3dd6f5" position={[3, 3, 3]} scale={[4, 4, 1]} />
                      <Lightformer form="rect" intensity={1.4} color="#6040ff" position={[-3, -3, 2]} scale={[4, 4, 1]} />
                    </Environment>
                  </Canvas>
                </WebGLErrorBoundary>
              ) : (
                <CssCubeFallback />
              )}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-4 left-4 text-[10px] font-mono tracking-widest uppercase text-primary/60">
                  <div>{language === 'es' ? 'Sistemas // Arquitectura Modular' : 'Systems // Modular Architecture'}</div>
                </div>
                <div className="absolute top-4 right-4 flex gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 h-px bg-gradient-to-r from-primary/30 via-primary/60 to-primary/30" />
              </div>
            </div>
          </div>

          <div className="showcase-stats grid grid-cols-3 border-t border-b border-white/10 divide-x divide-white/10">
            {[
              { value: "100%", label: language === 'es' ? "Código a medida" : "Custom-built code" },
              { value: "< 1s", label: language === 'es' ? "Carga optimizada" : "Optimized load" },
              { value: "End-to-End", label: language === 'es' ? "Diseño + Despliegue" : "Design + Deploy" },
            ].map((stat, i) => (
              <div key={i} className="showcase-stat opacity-0 py-5 px-3 text-center">
                <div className="text-xl md:text-2xl font-black text-white">{stat.value}</div>
                <div className="text-[11px] font-mono text-white/45 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
