import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLanguage } from "@/lib/LanguageContext"

gsap.registerPlugin(ScrollTrigger)

export function CTASection() {
  const { language } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-item",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: contentRef.current, start: "top 82%" },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="cta" className="relative py-24 md:py-36 overflow-hidden bg-transparent scroll-mt-24">
      <div ref={contentRef} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="cta-item opacity-0 flex items-center justify-center gap-3 mb-8">
          <span className="h-px w-10 bg-white/15" />
          <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-primary">
            05 / {language === "es" ? "Contacto" : "Contact"}
          </span>
          <span className="h-px w-10 bg-white/15" />
        </div>

        <h2 className="cta-item opacity-0 text-5xl md:text-8xl font-black tracking-[-0.04em] mb-8 leading-[0.92] text-white">
          {language === "es" ? "Tu proyecto" : "Your project"} <br />
          <span className="text-gradient">{language === "es" ? "empieza aquí." : "starts here."}</span>
        </h2>

        <p className="cta-item opacity-0 text-white/55 text-base md:text-xl leading-relaxed mb-10 md:mb-12 max-w-2xl mx-auto font-normal px-4">
          {language === "es"
            ? "Contanos qué necesitás construir. En una llamada de 30 minutos definimos alcance técnico, tiempos reales de entrega y presupuesto."
            : "Tell us what you need to build. In a 30-minute call we define technical scope, realistic timelines, and budget."}
        </p>

        <div className="cta-item opacity-0 flex flex-row gap-3 md:gap-5 justify-center mb-16 md:mb-20 px-4">
          <a href="https://wa.me/5491163704522" target="_blank" rel="noopener noreferrer" className="cyber-button text-xs md:text-sm flex items-center justify-center whitespace-nowrap md:w-60">
            {language === "es" ? "Hablar por WhatsApp" : "Chat on WhatsApp"}
          </a>
          <a href="mailto:wave1frame@gmail.com" className="px-6 py-3.5 text-xs md:text-sm rounded-full font-semibold tracking-wide text-white border border-white/15 hover:border-white/40 transition-colors flex items-center justify-center whitespace-nowrap md:w-56">
            {language === "es" ? "Enviar Email" : "Send Email"}
          </a>
        </div>

        <div className="cta-item opacity-0 grid grid-cols-2 md:grid-cols-4 border-t border-l border-white/10 max-w-4xl mx-auto text-left">
          {(language === "es"
            ? [
                { step: "01", label: "Discovery", val: "30 min" },
                { step: "02", label: "Propuesta & Alcance", val: "48 hs" },
                { step: "03", label: "Sprints Semanales", val: "Demos" },
                { step: "04", label: "Entrega & Código", val: "100% Tuyo" },
              ]
            : [
                { step: "01", label: "Discovery Call", val: "30 min" },
                { step: "02", label: "Scope & Proposal", val: "48 hrs" },
                { step: "03", label: "Weekly Sprints", val: "Live Demos" },
                { step: "04", label: "Handoff & Code", val: "Full Ownership" },
              ]
          ).map((item) => (
            <div key={item.step} className="p-5 md:p-6 border-r border-b border-white/10 bg-[#060c14]/50 backdrop-blur-sm">
              <div className="text-[10px] font-mono text-primary/80 mb-1.5">{item.step}</div>
              <div className="text-lg md:text-xl font-black text-white mb-1">{item.val}</div>
              <div className="text-[10px] font-mono tracking-[0.16em] uppercase text-white/45">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
