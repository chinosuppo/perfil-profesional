import { useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import DatoSur from './components/DatoSur'
import About from './components/About'
import Contact from './components/Contact'
import { contact, PROFILES, profile } from './data/projects'
import { useTheme } from './hooks/useTheme'
import { useProfileFilter } from './hooks/useProfileFilter'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * CV modular / web profesional.
 * - Tema claro/oscuro: useTheme()
 * - Enfoque (?perfil=operaciones | datos): useProfileFilter()
 * - Contenido editable: src/data/projects.js
 */
export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { perfil, setPerfil } = useProfileFilter()

  // Imprimir: el CSS @media print limpia la vista; los proyectos ya están filtrados por el enfoque activo.
  const handlePrint = useCallback(() => {
    const prevTitle = document.title
    document.title = `CV - ${profile.name} - ${PROFILES[perfil].label}` // nombre sugerido del PDF
    window.print()
    document.title = prevTitle
  }, [perfil])

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Encabezado visible solo al imprimir / exportar PDF */}
      <div className="print-only border-b border-line px-5 pb-4">
        <p className="text-2xl font-bold">{profile.name}</p>
        <p className="text-sm">
          {profile.role} · Enfoque: {PROFILES[perfil].label}
        </p>
        <p className="mt-1 text-xs">
          {contact.email} · {contact.whatsappLabel} · {contact.linkedinLabel}
        </p>
      </div>

      <main>
        <Hero perfil={perfil} onChangePerfil={setPerfil} onPrint={handlePrint} />
        <Projects perfil={perfil} />
        <DatoSur />
        <About />
        <Contact />
      </main>

      <footer className="no-print border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-sm text-muted sm:flex-row sm:px-8">
          <p>
            © {CURRENT_YEAR} {profile.name}
          </p>
          <p>Consultoría Operativa · Análisis de Datos · Soluciones con IA</p>
        </div>
      </footer>
    </>
  )
}
