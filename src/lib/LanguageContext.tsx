import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "es" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  es: {
    "nav.services": "Servicios",
    "nav.about": "Nosotros",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",
    "nav.start": "Empezar",
    "hero.badge": "Estudio de Ingeniería & Diseño Digital",
    "hero.desc": "Diseñamos y desarrollamos plataformas web, aplicaciones y sistemas a medida para marcas y empresas que buscan velocidad, criterio visual y resultados medibles.",
    "hero.cta.connect": "Iniciar Proyecto",
    "hero.cta.how": "Ver Proyectos",
    "hero.side": "Buenos Aires, AR // Estudio Digital",
    "hero.scroll": "Desliza para explorar",
  },
  en: {
    "nav.services": "Services",
    "nav.about": "About Us",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.start": "Start",
    "hero.badge": "Digital Engineering & Design Studio",
    "hero.desc": "We design and build custom web platforms, applications, and software systems for brands and businesses seeking speed, visual craft, and measurable outcomes.",
    "hero.cta.connect": "Start a Project",
    "hero.cta.how": "View Projects",
    "hero.side": "Buenos Aires, AR // Digital Studio",
    "hero.scroll": "Scroll to explore",
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("es")

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations["es"]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
