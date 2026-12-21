import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Canvas } from "@react-three/fiber"
import { Logo3DModel } from "./Logo3D"
import { useLanguage } from "@/lib/LanguageContext"
import { useInView } from "@/hooks/useInView"
import { WebGLErrorBoundary } from "@/lib/webgl"

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const { language } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const { ref: logoInViewRef, inView, hasEntered } = useInView("250px")

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative py-24 md:py-36 bg-transparent overflow-hidden border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="about-reveal flex items-center gap-3">
              <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-primary">
                03 / {language === 'es' ? 'Nuestra Esencia' : 'Our Essence'}
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className="about-reveal flex items-center gap-6">
              <div ref={logoInViewRef} className="h-24 w-24 lg:h-28 lg:w-28 relative z-10 pointer-events-none shrink-0">
                {hasEntered && (
                  <WebGLErrorBoundary>
                    <Canvas frameloop={inView ? "always" : "never"} camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true }}>
                      <ambientLight intensity={1.5} />
                      <pointLight position={[10, 10, 10]} intensity={25} color="#3dd6f5" />
                      <pointLight position={[-10, -10, -10]} intensity={20} color="#6040ff" />
                      <spotLight position={[0, 5, 0]} intensity={30} angle={0.5} penumbra={1} color="#ffffff" />
                      <Logo3DModel />
                    </Canvas>
                  </WebGLErrorBoundary>
                )}
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-[0.95] tracking-[-0.03em]">
                {language === 'es' ? 'Arquitectos del ' : 'Architects of the '}<br />
                <span className="text-gradient">{language === 'es' ? 'Futuro Digital.' : 'Digital Future.'}</span>
              </h2>
            </div>
            
            <p className="about-reveal text-lg text-white/55 leading-relaxed max-w-xl">
              {language === 'es' 
                ? 'WaveFrame combina criterio de diseño, ingeniería de software y automatización para construir productos digitales rápidos, mantenibles y pensados para escalar sin deuda técnica.'
                : 'WaveFrame combines design craft, software engineering, and automation to build fast, maintainable digital products engineered to scale without technical debt.'}
            </p>

            <div className="about-reveal pt-2">
              <p className="text-white/75 font-medium italic border-l border-primary/60 pl-5 text-sm md:text-base">
                {language === 'es'
                  ? '"Cada línea de código y cada decisión visual tienen un único propósito: resolver problemas reales de negocio con precisión."'
                  : '"Every line of code and every visual decision serves one purpose: solving real business problems with precision."'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-white/10">
            {(language === 'es' ? [
              { code: "01", title: "Arquitectura", desc: "Código limpio, tipado y optimizado para carga real." },
              { code: "02", title: "Automatización", desc: "Integraciones con IA, bots y flujos que ahorran horas." },
              { code: "03", title: "Producto", desc: "Iteración ágil con entregas semanales verificables." },
              { code: "04", title: "Diseño UI/UX", desc: "Interfaces sobrias que guían al usuario a convertir." },
            ] : [
              { code: "01", title: "Architecture", desc: "Clean, typed code optimized for real-world speed." },
              { code: "02", title: "Automation", desc: "AI integrations, bots, and workflows that save hours." },
              { code: "03", title: "Product", desc: "Agile iteration with verifiable weekly deliverables." },
              { code: "04", title: "UI/UX Design", desc: "Restrained interfaces built to guide user conversion." },
            ]).map((pillar) => (
              <div key={pillar.title} className="about-reveal p-7 md:p-8 border-r border-b border-white/10 hover:bg-white/[0.02] transition-colors duration-300 group flex flex-col justify-between min-h-[180px]">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-primary">{pillar.code}</span>
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/40 group-hover:text-white/80 transition-colors">
                    {pillar.title}
                  </span>
                </div>
                <div className="text-white/85 font-semibold leading-snug text-base md:text-lg">
                  {pillar.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
