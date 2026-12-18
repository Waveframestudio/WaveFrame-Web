import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLanguage } from "@/lib/LanguageContext"

gsap.registerPlugin(ScrollTrigger)

interface ProjectItem {
  name: string
  categoryEs: string
  categoryEn: string
  image?: string
  video?: string
  link: string
}

const projectsRow1: ProjectItem[] = [
  { name: "Rüne Car Rental", categoryEs: "Plataforma de Reservas", categoryEn: "Booking Platform", image: "/projects/rune.webp", link: "#" },
  { name: "SubUrban Store", categoryEs: "E-Commerce Moda", categoryEn: "Fashion E-Commerce", image: "/projects/SubUrban.webp", link: "#" },
  { name: "GamerTech Store", categoryEs: "E-Commerce + Cotizador", categoryEn: "E-Commerce + PC Builder", image: "/projects/gamertech.webp", link: "#" },
  { name: "Strong Gym", categoryEs: "Web & Panel de Turnos", categoryEn: "Web & Booking Panel", image: "/projects/StrongGym.webp", link: "#" },
  { name: "Kiruki Make It Happen", categoryEs: "Productora Audiovisual", categoryEn: "Production Studio", image: "/projects/kiruki.webp", link: "https://kiruki-makeit.netlify.app/" },
  { name: "Wave Barber", categoryEs: "SaaS & Turnos Online", categoryEn: "SaaS & Online Booking", image: "/projects/wave-barber.webp", link: "https://wave-barbershop.netlify.app/" },
]

const projectsRow2: ProjectItem[] = [
  { name: "Landing Crunchy - Mi Gusto x Flamin' Hot", categoryEs: "Campaña Interactiva", categoryEn: "Interactive Campaign", image: "/projects/landing-crunchy.webp", link: "https://migusto.com.ar/crunchy/" },
  { name: "QR Generator", categoryEs: "Herramienta Web", categoryEn: "Web Utility", image: "/projects/qr-generator.webp", link: "https://www.migusto.com.ar/tools/QR/" },
  { name: "AURA Social App", categoryEs: "App Móvil Social", categoryEn: "Social Mobile App", video: "/projects/AURA.mp4", link: "/projects/apps" },
  { name: "Password Generator", categoryEs: "Seguridad & Utilidad", categoryEn: "Security Utility", video: "/projects/passgen.mp4", link: "/projects/apps" },
  { name: "Realtime Translate", categoryEs: "IA & Traducción", categoryEn: "AI Translation", image: "/projects/translate.webp", link: "#" },
  { name: "Massive Email Sender", categoryEs: "Sistema de Campañas", categoryEn: "Campaign System", image: "/projects/massive-emailsystem.webp", link: "#" },
  { name: "Photo Party App", categoryEs: "Web App Eventos", categoryEn: "Event Web App", image: "/projects/photo-party.webp", link: "https://mis15bianca-recuerdos.netlify.app/" },
]

export function ProjectsSection() {
  const { language } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="relative pt-10 pb-32 bg-[#060c14] overflow-hidden border-t border-white/5 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10">
        <div className="project-header text-center space-y-6">
          <div className="inline-flex items-center gap-3 glass px-4 py-2 rounded-full border border-primary/20">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-primary">
              {language === 'es' ? 'Trabajos' : 'Works'}
            </span>
          </div>
          <h2 className="text-[34px] sm:text-4xl md:text-6xl font-black text-white tracking-tighter whitespace-nowrap">
            {language === 'es' ? 'Proyectos ' : 'Featured '}
            <span className="text-gradient">{language === 'es' ? 'Destacados' : 'Projects'}</span>
          </h2>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-6 overflow-hidden">
        {/* Fila 1 - Izquierda a Derecha */}
        <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused]">
          {[...projectsRow1, ...projectsRow1].map((project, i) => (
            <ProjectCard key={`r1-${i}`} project={project} />
          ))}
        </div>

        {/* Fila 2 - Derecha a Izquierda */}
        <div className="flex gap-6 w-max animate-marquee-reverse hover:[animation-play-state:paused]">
          {[...projectsRow2, ...projectsRow2].map((project, i) => (
            <ProjectCard key={`r2-${i}`} project={project} />
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-14 text-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full glass glass-hover border border-white/10 text-xs font-bold tracking-[0.2em] uppercase text-white/80 hover:text-primary transition-all"
        >
          {language === 'es' ? 'Explorar catálogo completo' : 'Explore full catalog'}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const { language } = useLanguage()
  const videoRef = useRef<HTMLVideoElement>(null)
  const cardClassName = "group relative block w-[300px] md:w-[450px] h-[200px] md:h-[280px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden bg-white/5 border border-white/10"

  const content = (
    <>
      {project.video ? (
        <video 
          ref={videoRef}
          src={`${project.video}#t=0.5`}
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
      ) : (
        <img 
          src={project.image} 
          alt={project.name} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060c14] via-[#060c14]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="absolute inset-x-0 bottom-0 p-8 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
        <div className="text-[10px] font-mono tracking-[0.2em] uppercase text-primary mb-1.5">
          {language === 'es' ? project.categoryEs : project.categoryEn}
        </div>
        <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">{project.name}</h3>
        <div className="mt-3 h-[2px] w-12 bg-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 delay-100" />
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
        {content}
      </div>
    )
  }

  if (project.link.startsWith("/")) {
    return (
      <Link to={project.link} {...mediaHandlers} className={`${cardClassName} cursor-pointer`}>
        {content}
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
      {content}
    </a>
  )
}
