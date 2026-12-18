import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { useLanguage } from "@/lib/LanguageContext"
import { useIsMobile } from "@/hooks/useIsMobile"
import { useInView } from "@/hooks/useInView"

const HeroScene = lazy(() => import("./HeroScene").then((m) => ({ default: m.HeroScene })))

export function HUD() {
  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Subtle editorial frame */}
      <div className="hud-element absolute top-24 left-6 md:top-32 md:left-10 space-y-1.5 opacity-0">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-[9px] md:text-[10px] font-semibold tracking-[0.25em] uppercase text-white/40">
            Buenos Aires · AR
          </span>
        </div>
        <div className="w-12 h-px bg-gradient-to-r from-primary/40 to-transparent" />
      </div>

      <div className="hud-element absolute bottom-24 right-6 md:bottom-20 md:right-10 text-right space-y-1 opacity-0 hidden md:block">
        <div className="text-[10px] font-semibold tracking-[0.25em] uppercase text-white/35">
          WaveFrame Studio
        </div>
        <div className="font-mono text-[11px] text-white/50">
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

import { useWebGLSupport, WebGLErrorBoundary } from "@/lib/webgl"

export function Hero() {
  const { language, t } = useLanguage()
  const isMobile = useIsMobile()
  const phrases = language === 'es' ? phrasesES : phrasesEN
  
  const webGLAvailable = useWebGLSupport()
  const { ref: canvasInViewRef, inView: isHeroInView } = useInView("100px")
  const [sceneReady, setSceneReady] = useState(false)
  const [phraseIndex] = useState(() => Math.floor(Math.random() * phrasesES.length))
  const currentPhrase = phrases[phraseIndex] ?? phrases[0]
  const titleRef = useRef<HTMLHeadingElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial State
      gsap.set([".title-reveal", ".hero-description", ".hero-cta", ".scroll-indicator"], {
        opacity: 0
      })

      // 2. Crisp Editorial Entrance Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      tl.to(".hud-element", {
          opacity: 1,
          duration: 0.7,
          stagger: 0.1
        })
        .fromTo(".title-reveal",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.12 },
          "-=0.5"
        )
        .to(".hero-description", {
          opacity: 1,
          y: 0,
          duration: 0.65
        }, "-=0.45")
        .to(".scroll-indicator", {
          opacity: 1,
          duration: 0.6
        }, "-=0.45")
        .fromTo(".hero-cta",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
          "-=0.4"
        )

      // 3. Subtle Parallax Mouse Move
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e
        const xPos = (clientX / window.innerWidth - 0.5) * 30
        const yPos = (clientY / window.innerHeight - 0.5) * 30
        gsap.to(".hud-element", {
          x: xPos,
          y: yPos,
          duration: 1.2,
          ease: "power2.out",
        })
      }
      window.addEventListener("mousemove", handleMouseMove)
      return () => window.removeEventListener("mousemove", handleMouseMove)
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Grain/Noise Overlay */}
      <div className="absolute inset-0 pointer-events-none z-[1] bg-noise opacity-[0.03]" />

      {/* HUD Layers */}
      <HUD />

      {/* 3D Scene - Only local on desktop */}
      {!isMobile && (
        <div
          ref={canvasInViewRef}
          className={`hero-canvas-container absolute inset-0 z-0 pointer-events-none transition-opacity duration-700 ${
            !webGLAvailable || sceneReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <WebGLErrorBoundary fallback={<FallbackOrb />}>
            {webGLAvailable ? (
              <Suspense fallback={null}>
                <HeroScene paused={!isHeroInView} onReady={() => setSceneReady(true)} />
              </Suspense>
            ) : (
              <FallbackOrb />
            )}
          </WebGLErrorBoundary>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center mt-[-5vh] md:mt-[-10vh]">
        <div className="space-y-6 md:space-y-8">
          <div className="flex flex-col items-center">
            <div className="title-reveal inline-flex items-center gap-2 glass px-4 py-1.5 md:px-5 md:py-2 rounded-full border border-white/10 mb-6 md:mb-8">
              <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-primary animate-ping" />
              <span className="text-[8px] md:text-xs font-black tracking-[0.2em] md:tracking-[0.4em] uppercase text-white/70 whitespace-nowrap">{t('hero.badge')}</span>
            </div>

            <h1 ref={titleRef} className="text-4xl sm:text-6xl md:text-[9vw] font-black leading-[1.1] md:leading-[0.85] tracking-tighter text-white uppercase italic overflow-visible py-2">
              <span className="title-reveal title-glitch block md:whitespace-nowrap">{currentPhrase[0]}</span>
              <span className="title-reveal text-gradient block not-italic md:whitespace-nowrap">{currentPhrase[1]}</span>
            </h1>
          </div>

          <p className="hero-description max-w-2xl mx-auto text-base md:text-2xl text-white/40 font-medium leading-relaxed translate-y-10 px-4 md:px-0">
            {t('hero.desc')}
          </p>
        </div>
      </div>

      {/* Decorative side text */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:block">
        <div className="text-[10px] font-bold tracking-[0.5em] uppercase text-white/10 origin-left -rotate-90">
          {t('hero.side')}
        </div>
      </div>

      {/* Bottom Scroll Indicator & CTAs */}
      <div className="scroll-indicator absolute bottom-16 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 md:gap-10 w-full max-w-4xl px-6 z-30">
        <div className="flex flex-row md:flex-row items-center justify-center gap-4 md:gap-16 w-full">
          <button
            onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="hero-cta cyber-button px-4 py-2.5 md:px-10 md:py-5 text-[9px] md:text-base w-auto"
          >
            {t('hero.cta.connect')}
          </button>
          
          <div className="hidden md:block w-px h-24 bg-gradient-to-b from-white/20 via-white/20 to-transparent relative overflow-hidden shrink-0">
            <div className="absolute top-0 left-0 w-full h-full bg-primary animate-scroll-line" />
          </div>

          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="hero-cta px-4 py-2 md:py-5 font-black text-white/50 hover:text-white transition-colors tracking-widest uppercase text-[8px] md:text-xs whitespace-nowrap"
          >
            {t('hero.cta.how')}
          </button>
        </div>
        <span className="hidden md:block text-[10px] font-black tracking-[0.3em] uppercase text-white/20">{t('hero.scroll')}</span>
      </div>
    </section>
  )
}
