import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Showcase } from "@/components/Showcase"
import { AboutSection } from "@/components/AboutSection"
import { ProjectsSection } from "@/components/ProjectsSection"
import { CTASection } from "@/components/CTASection"
import { Footer } from "@/components/Footer"
import { useIsMobile } from "@/hooks/useIsMobile"
import { useWebGLSupport, WebGLErrorBoundary } from "@/lib/webgl"

const ScrollBubbleScene = lazy(() =>
  import("@/components/ScrollBubbleScene").then((m) => ({ default: m.ScrollBubbleScene }))
)

const PrivacyPage = lazy(() => import("@/components/PrivacyPage").then((m) => ({ default: m.PrivacyPage })))
const TermsPage = lazy(() => import("@/components/TermsPage").then((m) => ({ default: m.TermsPage })))
const FAQPage = lazy(() => import("@/components/FAQPage").then((m) => ({ default: m.FAQPage })))
const ProjectsLanding = lazy(() => import("@/components/ProjectsLanding").then((m) => ({ default: m.ProjectsLanding })))

function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) return
    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current) return
      gsap.to(glowRef.current, {
        x: e.clientX - 200,
        y: e.clientY - 200,
        duration: 0.6,
        ease: "power2.out",
      })
    }
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [isMobile])

  if (isMobile) return null

  return (
    <div
      ref={glowRef}
      className="fixed pointer-events-none z-0 w-[400px] h-[400px] rounded-full"
      style={{
        background: "radial-gradient(circle, oklch(0.74 0.18 195 / 0.04) 0%, transparent 70%)",
        transform: "translate(-9999px, -9999px)",
      }}
    />
  )
}

function HomePage() {
  const webGLAvailable = useWebGLSupport()
  const [sceneReady, setSceneReady] = useState(false)

  return (
    <div id="home-scroll-root" className="relative">
      {webGLAvailable && (
        <div
          className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-700 ${
            sceneReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <WebGLErrorBoundary>
            <Suspense fallback={null}>
              <ScrollBubbleScene onReady={() => setSceneReady(true)} />
            </Suspense>
          </WebGLErrorBoundary>
        </div>
      )}
      <main className="relative z-10">
        <Hero />
        <Features />
        <Showcase />
        <AboutSection />
        <ProjectsSection />
        <CTASection />
      </main>
    </div>
  )
}

// Scroll to top and update canonical URL on route change
function PageRouterSEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);

    // Update canonical tag dynamically per route
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    const fullUrl = `https://waveframe.com.ar${pathname === '/' ? '/' : pathname}`;
    if (canonicalLink) {
      canonicalLink.setAttribute('href', fullUrl);
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', fullUrl);
      document.head.appendChild(canonicalLink);
    }
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-background">
        <PageRouterSEO />
        <CursorGlow />
        <Navbar />
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacidad" element={<PrivacyPage />} />
            <Route path="/terminos" element={<TermsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/projects" element={<ProjectsLanding />} />
            <Route path="/projects/:category" element={<ProjectsLanding />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
