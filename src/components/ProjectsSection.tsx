import { useRef } from "react"
import { Link } from "react-router-dom"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { useLanguage } from "@/lib/LanguageContext"

gsap.registerPlugin(ScrollTrigger)

interface ProjectItem {
  code: string
  name: string
  categoryEs: string
  categoryEn: string
  image?: string
  video?: string
  link: string
}

const featuredProjects: ProjectItem[] = [
  { code: "01", name: "Landing Crunchy - Mi Gusto x Flamin' Hot", categoryEs: "Campaña Interactiva", categoryEn: "Interactive Campaign", image: "/projects/landing-crunchy.webp", link: "https://migusto.com.ar/crunchy/" },
  { code: "02", name: "Wave Barber", categoryEs: "SaaS & Turnos Online", categoryEn: "SaaS & Online Booking", image: "/projects/wave-barber.webp", link: "https://wave-barbershop.netlify.app/" },
  { code: "03", name: "Kiruki Make It Happen", categoryEs: "Productora Audiovisual", categoryEn: "Production Studio", image: "/projects/kiruki.webp", link: "https://kiruki-makeit.netlify.app/" },
  { code: "04", name: "Photo Party App", categoryEs: "Web App Eventos", categoryEn: "Event Web App", image: "/projects/photo-party.webp", link: "https://mis15bianca-recuerdos.netlify.app/" },
  { code: "05", name: "QR Generator", categoryEs: "Herramienta Web", categoryEn: "Web Utility", image: "/projects/qr-generator.webp", link: "https://www.migusto.com.ar/tools/QR/" },
  { code: "06", name: "AURA Social App", categoryEs: "App Móvil Social", categoryEn: "Social Mobile App", video: "/projects/AURA.mp4", link: "/projects/apps" },
  { code: "07", name: "Rüne Car Rental", categoryEs: "Plataforma de Reservas", categoryEn: "Booking Platform", image: "/projects/rune.webp", link: "#" },
  { code: "08", name: "SubUrban Store", categoryEs: "E-Commerce Moda", categoryEn: "Fashion E-Commerce", image: "/projects/SubUrban.webp", link: "#" },
]

export function ProjectsSection() {
  const { language } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        ".project-header",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      )

      const mm = gsap.matchMedia()
      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current
        const trigger = triggerRef.current
        if (!track || !trigger) return

        const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96)

        const tween = gsap.to(track, {
          x: getScrollAmount,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top 12%",
            end: () => `+=${Math.max(track.scrollWidth - window.innerWidth + 96, 400)}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`
              }
            },
          },
        })

        return () => {
          tween.kill()
        }
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-transparent overflow-hidden border-b border-white/[0.06] scroll-mt-24"
    >
      <div ref={triggerRef} className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 mb-10 md:mb-12">
          <div className="project-header flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-primary">
                  04 / {language === "es" ? "Casos Seleccionados" : "Selected Works"}
                </span>
                <span className="h-px w-16 bg-white/15" />
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-[-0.03em] leading-[0.95]">
                {language === "es" ? "Proyectos " : "Featured "}
                <span className="text-gradient">{language === "es" ? "Destacados." : "Projects."}</span>
              </h2>
            </div>

            <div className="flex flex-col items-start md:items-end gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.2em] uppercase text-white/75 hover:text-primary transition-colors group"
              >
                <span>{language === "es" ? "Catálogo completo" : "Full catalog"}</span>
                <span className="w-6 h-px bg-white/30 group-hover:w-10 group-hover:bg-primary transition-all duration-300" />
                <span>→</span>
              </Link>
              <div className="hidden md:block w-48 h-px bg-white/10 overflow-hidden">
                <div
                  ref={progressRef}
                  className="h-full w-full bg-primary origin-left"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Pinned Track on Desktop, Snap Carousel on Mobile */}
        <div className="overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none px-6 md:px-12 pb-4 md:pb-0">
          <div ref={trackRef} className="flex gap-6 md:gap-8 w-max">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.code} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const { language } = useLanguage()
  const videoRef = useRef<HTMLVideoElement>(null)
  const cardClassName =
    "group relative flex flex-col w-[82vw] sm:w-[440px] md:w-[540px] lg:w-[600px] flex-shrink-0 snap-center"

  const inner = (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b121e]">
        {project.video ? (
          <video
            ref={videoRef}
            src={`${project.video}#t=0.5`}
            loop
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <img
            src={project.image}
            alt={project.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060c14]/70 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
      </div>

      <div className="flex items-baseline justify-between gap-4 pt-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] text-primary">{project.code}</span>
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/40">
              {language === "es" ? project.categoryEs : project.categoryEn}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-primary transition-colors">
            {project.name}
          </h3>
        </div>
        {project.link !== "#" && (
          <span className="text-xs font-mono text-white/40 group-hover:text-primary group-hover:translate-x-1 transition-all">
            ↗
          </span>
        )}
      </div>
    </>
  )

  const mediaHandlers = {
    onMouseEnter: () => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {})
      }
    },
    onMouseLeave: () => {
      if (videoRef.current) {
        videoRef.current.pause()
        videoRef.current.currentTime = 0.5
      }
    },
  }

  if (project.link === "#") {
    return (
      <div {...mediaHandlers} className={`${cardClassName} cursor-default`}>
        {inner}
      </div>
    )
  }

  if (project.link.startsWith("/")) {
    return (
      <Link to={project.link} {...mediaHandlers} className={`${cardClassName} cursor-pointer`}>
        {inner}
      </Link>
    )
  }

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      {...mediaHandlers}
      className={`${cardClassName} cursor-pointer`}
    >
      {inner}
    </a>
  )
}
