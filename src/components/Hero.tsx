import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLanguage } from "@/lib/LanguageContext"

gsap.registerPlugin(ScrollTrigger)

export function HUD() {
  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      <div className="hud-element absolute top-24 left-6 md:top-28 md:left-10 space-y-1.5 opacity-0">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/45">
            Buenos Aires · AR
          </span>
        </div>
        <div className="w-12 h-px bg-white/15" />
      </div>

      <div className="hud-element absolute top-24 right-6 md:top-28 md:right-10 text-right space-y-1 opacity-0 hidden md:block">
        <div className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/45">
          WaveFrame Studio
        </div>
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/30">
          Web · Apps · Sistemas
        </div>
      </div>
    </div>
  )
}

export function FallbackOrb() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-64 h-64">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-chart-2 rounded-full shadow-[0_0_100px_oklch(0.78_0.16_195_/_0.5)] animate-float" />
      </div>
    </div>
  )
}

const phrasesES = [
  ["Software", "a Medida"],
  ["Productos", "Digitales"],
  ["Diseño &", "Ingeniería"],
  ["Sistemas que", "Escalan"],
  ["Experiencias", "Web"],
]

const phrasesEN = [
  ["Custom", "Software"],
  ["Digital", "Products"],
  ["Design &", "Engineering"],
  ["Systems that", "Scale"],
  ["Web", "Experiences"],
]

export function Hero() {
  const { language, t } = useLanguage()
  const phrases = language === "es" ? phrasesES : phrasesEN

  const [phraseIndex, setPhraseIndex] = useState(() => Math.floor(Math.random() * phrasesES.length))
  const currentPhrase = phrases[phraseIndex] ?? phrases[0]
  const containerRef = useRef<HTMLDivElement>(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    const interval = setInterval(() => {
      const lines = containerRef.current?.querySelectorAll(".title-line")
      if (!lines || lines.length === 0) {
        setPhraseIndex((prev) => (prev + 1) % phrasesES.length)
        return
      }
      gsap.to(lines, {
        opacity: 0,
        filter: "blur(8px)",
        y: -8,
        duration: 0.45,
        stagger: 0.06,
        ease: "power2.inOut",
        onComplete: () => {
          setPhraseIndex((prev) => (prev + 1) % phrasesES.length)
        },
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    const lines = containerRef.current?.querySelectorAll(".title-line")
    if (!lines || lines.length === 0) return
    gsap.fromTo(
      lines,
      { opacity: 0, filter: "blur(8px)", y: 10 },
      { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.75, stagger: 0.08, ease: "power3.out" }
    )
  }, [phraseIndex])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([".hero-badge", ".hero-description", ".hero-cta", ".scroll-indicator"], {
        opacity: 0,
      })

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      tl.to(".hud-element", {
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
      })
        .fromTo(
          ".hero-badge",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55 },
          "-=0.4"
        )
        .fromTo(
          ".title-line",
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power4.out" },
          "-=0.35"
        )
        .fromTo(
          ".hero-description",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65 },
          "-=0.5"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
          "-=0.4"
        )
        .to(
          ".scroll-indicator",
          { opacity: 1, duration: 0.6 },
          "-=0.35"
        )

      // Editorial scroll parallax (scrub)
      gsap.to(".hero-parallax-text", {
        y: -90,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e
        const xPos = (clientX / window.innerWidth - 0.5) * 20
        const yPos = (clientY / window.innerHeight - 0.5) * 20
        gsap.to(".hud-element", {
          x: xPos,
          y: yPos,
          duration: 1.1,
          ease: "power2.out",
        })
      }
      window.addEventListener("mousemove", handleMouseMove, { passive: true })
      return () => window.removeEventListener("mousemove", handleMouseMove)
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-10 md:pt-40 md:pb-12 overflow-hidden border-b border-white/[0.06]"
    >
      <HUD />

      {/* Main Editorial Content */}
      <div className="hero-parallax-text relative z-20 max-w-7xl mx-auto px-6 w-full my-auto text-center">
        <div className="flex flex-col items-center">
          <div className="hero-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-black/30 backdrop-blur-md mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[10px] md:text-[11px] font-mono tracking-[0.22em] uppercase text-white/70 whitespace-nowrap">
              {t("hero.badge")}
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-[8.2vw] font-black leading-[0.9] tracking-[-0.04em] text-white uppercase not-italic overflow-visible py-2">
            <span className="block overflow-hidden py-1">
              <span className="title-line block md:whitespace-nowrap">{currentPhrase[0]}</span>
            </span>
            <span className="block overflow-hidden py-1">
              <span className="title-line text-gradient block font-light tracking-[-0.03em] md:whitespace-nowrap">{currentPhrase[1]}</span>
            </span>
          </h1>

          <p className="hero-description max-w-xl mx-auto text-base md:text-lg text-white/55 font-normal leading-relaxed mt-8 px-4 md:px-0">
            {t("hero.desc")}
          </p>
        </div>
      </div>

      {/* Bottom Editorial Action Bar */}
      <div className="scroll-indicator relative z-30 max-w-7xl mx-auto px-6 w-full pt-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="hero-cta cyber-button text-xs md:text-sm"
            >
              {t("hero.cta.connect")}
            </button>
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="hero-cta px-5 py-3 rounded-full border border-white/15 hover:border-white/40 text-xs font-semibold tracking-wider uppercase text-white/75 hover:text-white transition-colors"
            >
              {t("hero.cta.how")}
            </button>
          </div>

          <div className="hidden md:flex items-center gap-3 text-[10px] font-mono tracking-[0.25em] uppercase text-white/35">
            <span>{t("hero.scroll")}</span>
            <span className="w-8 h-px bg-white/25" />
            <span>01</span>
          </div>
        </div>
      </div>
    </section>
  )
}
