import { useEffect, useRef, useMemo } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Environment, Lightformer, Sphere, MeshDistortMaterial, Points, PointMaterial } from "@react-three/drei"
import * as THREE from "three"
import { useLanguage } from "@/lib/LanguageContext"
import { useIsMobile } from "@/hooks/useIsMobile"
import { useInView } from "@/hooks/useInView"
import { WebGLErrorBoundary } from "@/lib/webgl"

gsap.registerPlugin(ScrollTrigger)

function Starfield() {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(500 * 3)
    for (let i = 0; i < 500; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return arr
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.05
      ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1
    }
  })

  return (
    <Points ref={ref} positions={positions}>
      <PointMaterial transparent color="#3dd6f5" size={0.05} sizeAttenuation={true} depthWrite={false} />
    </Points>
  )
}

export function CTASection() {
  const { language } = useLanguage()
  const isMobile = useIsMobile()
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const { ref: canvasInViewRef, inView, hasEntered } = useInView("250px")

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-item",
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: contentRef.current, start: "top 82%" },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="cta" className="relative pt-2 pb-32 overflow-hidden bg-[#060c14] scroll-mt-32">
      <div ref={canvasInViewRef} className="absolute inset-0 z-0">
        {hasEntered && (
          <WebGLErrorBoundary>
            <Canvas 
              frameloop={inView ? "always" : "never"}
              camera={{ position: [0, 0, 5] }}
              dpr={[1, 1.5]}
              gl={{ powerPreference: "high-performance", antialias: true }}
            >
              <Starfield />
              <Float speed={4} rotationIntensity={2} floatIntensity={2}>
                <Sphere args={[isMobile ? 1 : 1.5, 32, 32]} position={[0, 0, -2]}>
                  <MeshDistortMaterial color="#3dd6f5" speed={2} distort={0.6} roughness={0} metalness={1} transparent opacity={0.2} />
                </Sphere>
              </Float>
              <Environment resolution={128} frames={1}>
                <Lightformer form="ring" intensity={1.5} color="#3dd6f5" position={[0, 3, -4]} scale={6} />
              </Environment>
            </Canvas>
          </WebGLErrorBoundary>
        )}
      </div>

      <div ref={contentRef} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="cta-item opacity-0 inline-flex items-center gap-3 glass rounded-full px-5 py-2 border border-primary/20 mb-10">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
          <span className="text-xs font-black tracking-[0.3em] uppercase text-primary">
            {language === 'es' ? 'Contacto' : 'Contact'}
          </span>
        </div>

        <h2 className="cta-item opacity-0 text-5xl md:text-9xl font-black tracking-tighter mb-8 md:mb-10 leading-[1] md:leading-[0.85] text-white">
          {language === 'es' ? 'Tu proyecto' : 'Your project'} <br />
          <span className="text-gradient">{language === 'es' ? 'empieza aquí.' : 'starts here.'}</span>
        </h2>

        <p className="cta-item opacity-0 text-white/50 text-lg md:text-2xl leading-relaxed mb-10 md:mb-14 max-w-3xl mx-auto font-medium px-4">
          {language === 'es'
            ? 'Contanos qué necesitás construir. En una llamada de 30 minutos definimos alcance técnico, tiempos reales de entrega y presupuesto.'
            : 'Tell us what you need to build. In a 30-minute call we define technical scope, realistic timelines, and budget.'}
        </p>

        <div className="cta-item opacity-0 flex flex-row gap-3 md:gap-6 justify-center mb-16 md:mb-20 px-4">
          <a href="https://wa.me/5491163704522" target="_blank" rel="noopener noreferrer" className="cyber-button px-4 py-3 md:px-8 md:py-5 text-[10px] md:text-base flex items-center justify-center whitespace-nowrap md:w-64">
            {language === 'es' ? 'Hablar por WhatsApp' : 'Chat on WhatsApp'}
          </a>
          <a href="mailto:wave1frame@gmail.com" className="px-4 py-3 md:px-8 md:py-5 text-[10px] md:text-base rounded-xl font-black glass glass-hover text-white border border-white/10 transition-all hover:scale-105 flex items-center justify-center whitespace-nowrap md:w-64">
            {language === 'es' ? 'Enviar Email' : 'Send Email'}
          </a>
        </div>

        <div className="cta-item opacity-0 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto text-left">
          {(language === 'es' ? [
            { step: "01", label: "Discovery", val: "30 min" },
            { step: "02", label: "Propuesta & Alcance", val: "48 hs" },
            { step: "03", label: "Sprints Semanales", val: "Demos" },
            { step: "04", label: "Entrega & Código", val: "100% Tuyo" },
          ] : [
            { step: "01", label: "Discovery Call", val: "30 min" },
            { step: "02", label: "Scope & Proposal", val: "48 hrs" },
            { step: "03", label: "Weekly Sprints", val: "Live Demos" },
            { step: "04", label: "Handoff & Code", val: "Full Ownership" },
          ]).map((item) => (
            <div key={item.step} className="glass p-4 md:p-6 rounded-2xl border border-white/5">
              <div className="text-[10px] font-mono text-primary/70 mb-1">{item.step}</div>
              <div className="text-xl md:text-2xl font-black text-white mb-1">{item.val}</div>
              <div className="text-[9px] md:text-[10px] font-bold tracking-[0.18em] uppercase text-white/40">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
