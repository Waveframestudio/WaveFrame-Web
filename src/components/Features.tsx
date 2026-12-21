import { useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLanguage } from "@/lib/LanguageContext"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger)

const targetAudienceES = [
  { label: "Startups & Emprendedores", code: "01" },
  { label: "Consultores & Agencias", code: "02" },
  { label: "Servicios & Logística", code: "03" },
  { label: "E-Commerce & Retail", code: "04" },
  { label: "PyMEs en Crecimiento", code: "05" },
  { label: "Industria & Manufactura", code: "06" },
]

const targetAudienceEN = [
  { label: "Startups & Founders", code: "01" },
  { label: "Consultants & Agencies", code: "02" },
  { label: "Services & Logistics", code: "03" },
  { label: "E-Commerce & Retail", code: "04" },
  { label: "Growing SMEs", code: "05" },
  { label: "Industry & Manufacturing", code: "06" },
]

const featuresES = [
  {
    code: "01",
    tag: "Conversión",
    badge: "Ventas & Leads",
    title: "Landing Pages de Alta Conversión",
    desc: "Páginas web ultra rápidas diseñadas con estrategia visual para captar leads, impulsar campañas publicitarias y convertir visitas en clientes activos.",
    metric: "Foco en Conversión",
  },
  {
    code: "02",
    tag: "E-Commerce",
    badge: "Ventas 24/7",
    title: "Tiendas en Línea & E-Commerce",
    desc: "Plataformas de venta online a medida, seguras y optimizadas para brindar una experiencia de compra fluida que maximice tus ingresos.",
    metric: "Checkout Rápido",
  },
  {
    code: "03",
    tag: "Aplicaciones",
    badge: "iOS / Android / Web",
    title: "Apps Web & Móviles Nativas",
    desc: "Desarrollo de aplicaciones móviles y web de alto rendimiento con interfaces intuitivas y arquitecturas escalables preparadas para miles de usuarios.",
    metric: "Multi-Plataforma",
  },
  {
    code: "04",
    tag: "Industria & Pymes",
    badge: "Gestión A Medida",
    title: "Sistemas Industriales & ERPs",
    desc: "Software de gestión empresarial e industrial para control de stock, procesos operativos y automatización interna adaptado al 100% a tu empresa.",
    metric: "ERP / CRM Integrado",
  },
  {
    code: "05",
    tag: "Automatización",
    badge: "Bots & IA",
    title: "Bots de Automatización & ATC",
    desc: "Bots inteligentes de atención al cliente e integraciones de automatización que responden dudas, agendan citas y operan sin descanso.",
    metric: "Atención Automatizada",
  },
  {
    code: "06",
    tag: "All-in-One",
    badge: "Infraestructura",
    title: "Hosting Cloud, Mantenimiento & Email",
    desc: "Servicio integral de servidores veloces, seguridad continua, correos corporativos y soporte técnico para mantener tu ecosistema web óptimo.",
    metric: "Cloud & Seguridad",
  },
]

const featuresEN = [
  {
    code: "01",
    tag: "Conversion",
    badge: "Sales & Leads",
    title: "High-Converting Landing Pages",
    desc: "Ultra-fast web pages designed with visual strategy to capture leads, boost ad campaigns, and turn visits into active clients.",
    metric: "Conversion Focus",
  },
  {
    code: "02",
    tag: "E-Commerce",
    badge: "24/7 Sales",
    title: "Online Stores & E-Commerce",
    desc: "Tailor-made, secure, and optimized online shopping platforms designed for seamless checkout and revenue growth.",
    metric: "Fast Checkout",
  },
  {
    code: "03",
    tag: "Applications",
    badge: "iOS / Android / Web",
    title: "Web & Native Mobile Apps",
    desc: "High-performance mobile and web applications with intuitive interfaces and scalable architectures.",
    metric: "Multi-Platform",
  },
  {
    code: "04",
    tag: "Industry & SMEs",
    badge: "Custom Management",
    title: "Industrial Systems & Custom ERPs",
    desc: "Industrial and business management software for stock control, operational workflows, and internal automation.",
    metric: "Integrated ERP / CRM",
  },
  {
    code: "05",
    tag: "Automation",
    badge: "Bots & AI",
    title: "Automation Bots & Customer Care",
    desc: "Smart customer support bots and automation integrations that handle inquiries, schedule appointments, and run continuously.",
    metric: "Automated Support",
  },
  {
    code: "06",
    tag: "All-in-One",
    badge: "Infrastructure",
    title: "Cloud Hosting, Maintenance & Email",
    desc: "Full-service package including fast servers, continuous security, corporate emails, and ongoing technical support.",
    metric: "Cloud & Security",
  },
]

export function Features() {
  const { language } = useLanguage()
  const features = language === "es" ? featuresES : featuresEN
  const audiences = language === "es" ? targetAudienceES : targetAudienceEN
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        ".features-sticky-reveal",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      )

      const rows = gsap.utils.toArray<HTMLElement>(".feature-row")
      rows.forEach((row) => {
        const line = row.querySelector(".feature-hairline")
        const body = row.querySelector(".feature-row-body")

        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 86%" },
            }
          )
        }

        if (body) {
          gsap.fromTo(
            body,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 86%" },
            }
          )
        }
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative py-24 md:py-36 bg-transparent border-b border-white/[0.06] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="features-sticky-reveal flex items-center gap-3">
              <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-primary">
                01 / {language === "es" ? "Capacidades" : "Capabilities"}
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <h2 className="features-sticky-reveal text-4xl sm:text-5xl md:text-6xl font-black tracking-[-0.03em] text-white leading-[0.95]">
              {language === "es" ? (
                <>
                  Ingeniería web para{" "}
                  <span className="text-gradient">marcas que buscan escala.</span>
                </>
              ) : (
                <>
                  Web engineering for{" "}
                  <span className="text-gradient">brands built to scale.</span>
                </>
              )}
            </h2>

            <p className="features-sticky-reveal text-white/55 text-base md:text-lg leading-relaxed">
              {language === "es"
                ? "Arquitectura moderna, rápida y a medida sin las limitaciones de plantillas genéricas. Diseñamos cada sistema para convertir y perdurar."
                : "Modern, fast, custom architecture without the constraints of generic templates. Every system is built to convert and last."}
            </p>

            {/* Target Audiences */}
            <div className="features-sticky-reveal pt-2 space-y-3">
              <div className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/35">
                {language === "es" ? "Diseñado para" : "Built for"}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {audiences.map((aud) => (
                  <div
                    key={aud.code}
                    className="flex items-center gap-2.5 py-2 border-b border-white/[0.07] text-xs font-medium text-white/75"
                  >
                    <span className="font-mono text-[10px] text-primary">{aud.code}</span>
                    <span>{aud.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="features-sticky-reveal pt-2">
              <a
                href="#cta"
                className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.2em] uppercase text-white hover:text-primary transition-colors group"
              >
                <span>{language === "es" ? "Hablemos de tu proyecto" : "Discuss your project"}</span>
                <span className="w-8 h-px bg-white/40 group-hover:w-12 group-hover:bg-primary transition-all duration-300" />
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Editorial Rows Right Column */}
          <div className="lg:col-span-7">
            {features.map((f, i) => (
              <div
                key={f.code}
                className={`feature-row relative py-8 md:py-10 ${
                  i === features.length - 1 ? "border-b border-white/10" : ""
                }`}
              >
                <div className="feature-hairline absolute top-0 left-0 right-0 h-px bg-white/12 origin-left" />
                <div className="feature-row-body group flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-primary">{f.code}</span>
                      <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/40">
                        {f.tag} · {f.badge}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono tracking-[0.15em] uppercase text-white/60 border border-white/10 px-3 py-1 rounded-full">
                      {f.metric}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white group-hover:text-primary transition-colors duration-300">
                    {f.title}
                  </h3>

                  <p className="text-sm md:text-base text-white/55 leading-relaxed max-w-2xl">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
