import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Canvas } from "@react-three/fiber"
import { Logo3DModel } from "./Logo3D"
import { useLanguage } from "@/lib/LanguageContext"
import { useIsMobile } from "@/hooks/useIsMobile"
import { useInView } from "@/hooks/useInView"
import { WebGLErrorBoundary } from "@/lib/webgl"

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const { language } = useLanguage()
  const isMobile = useIsMobile()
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
    <section ref={sectionRef} id="about" className="relative py-12 md:py-32 bg-[#060c14] overflow-hidden border-t border-white/5">
      {/* Background grid texture - Hidden on mobile */}
      {!isMobile && (
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      )}

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="about-reveal flex flex-row items-center lg:flex-col lg:items-start gap-4">
              {/* 3D Logo moved here */}
              <div ref={logoInViewRef} className="h-32 w-32 lg:h-40 lg:w-40 mb-0 lg:mb-[-20px] relative z-10 pointer-events-none -ml-2 lg:-ml-6">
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

              <div className="inline-flex items-center gap-3 glass px-4 py-2 rounded-full border border-primary/20">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-[10px] font-black tracking-[0.3em] uppercase text-primary">
                  {language === 'es' ? 'Nuestra Esencia' : 'Our Essence'}
                </span>
              </div>
            </div>
            
            <h2 className="about-reveal text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter">
              {language === 'es' ? 'Arquitectos del ' : 'Architects of the '}<br />
              <span className="text-gradient">{language === 'es' ? 'Futuro Digital.' : 'Digital Future.'}</span>
            </h2>
            
            <p className="about-reveal text-xl text-white/50 leading-relaxed max-w-xl">
              {language === 'es' 
                ? 'WaveFrame combina criterio de diseño, ingeniería de software y automatización para construir productos digitales rápidos, mantenibles y pensados para escalar sin deuda técnica.'
                : 'WaveFrame combines design craft, software engineering, and automation to build fast, maintainable digital products engineered to scale without technical debt.'}
            </p>

            <div className="about-reveal space-y-6 pt-4">
              <p className="text-white/70 font-medium italic border-l-2 border-primary pl-6">
                {language === 'es'
                  ? '"Cada línea de código y cada decisión visual tienen un único propósito: resolver problemas reales de negocio con precisión."'
                  : '"Every line of code and every visual decision serves one purpose: solving real business problems with precision."'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-6">
            {(language === 'es' ? [
              { title: "Arquitectura", desc: "Código limpio, tipado y optimizado para carga real." },
              { title: "Automatización", desc: "Integraciones con IA, bots y flujos que ahorran horas." },
              { title: "Producto", desc: "Iteración ágil con entregas semanales verificables." },
              { title: "Diseño UI/UX", desc: "Interfaces sobrias que guían al usuario a convertir." },
            ] : [
              { title: "Architecture", desc: "Clean, typed code optimized for real-world speed." },
              { title: "Automation", desc: "AI integrations, bots, and workflows that save hours." },
              { title: "Product", desc: "Agile iteration with verifiable weekly deliverables." },
              { title: "UI/UX Design", desc: "Restrained interfaces built to guide user conversion." },
            ]).map((pillar) => (
              <div key={pillar.title} className="about-reveal glass p-4 md:p-8 rounded-2xl md:rounded-3xl border border-white/5 hover:border-primary/30 transition-all duration-500 group aspect-square flex flex-col justify-center lg:aspect-auto lg:block">
                <div className="text-primary font-black mb-1 md:mb-4 tracking-widest uppercase text-[10px] md:text-sm lg:text-xs opacity-50 group-hover:opacity-100 transition-opacity">
                  {pillar.title}
                </div>
                <div className="text-white/80 font-bold leading-tight text-sm md:text-xl lg:text-base md:leading-relaxed lg:leading-tight">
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
