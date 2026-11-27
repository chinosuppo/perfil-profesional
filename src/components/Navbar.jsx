import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/projects'

const LINKS = [
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#dato-sur', label: 'Dato Sur' },
  { href: '#trayectoria', label: 'Trayectoria' },
  { href: '#contacto', label: 'Contacto' },
]

/** Interruptor tipo "switch" para alternar modo claro / oscuro */
function ThemeSwitch({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={isDark ? 'Modo claro' : 'Modo oscuro'}
      onClick={onToggle}
      className="inline-flex h-11 w-15 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2"
    >
      {/* Pista visual: el área táctil del botón mide 44px, la pista 32px */}
      <span className="relative flex h-8 w-15 items-center rounded-full border border-line bg-surface-2 transition-colors" aria-hidden="true">
        <Sun className="absolute left-2 h-3.5 w-3.5 text-muted" />
        <Moon className="absolute right-2 h-3.5 w-3.5 text-muted" />
        <span
          className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-on-accent shadow-sm transition-transform duration-300 motion-reduce:transition-none ${
            isDark ? 'translate-x-8' : 'translate-x-1'
          }`}
        >
          {isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
        </span>
      </span>
    </button>
  )
}

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Sombra/borde sutil al hacer scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-colors ${
        scrolled ? 'border-line bg-bg/85' : 'border-transparent bg-bg/60'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Principal">
        {/* Marca personal */}
        <a href="#inicio" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-sm font-bold text-on-accent">
            {profile.brand
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </span>
          <span className="font-semibold tracking-tight text-ink">{profile.brand}</span>
        </a>

        {/* Enlaces escritorio */}
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-accent-soft hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <span className="mx-2 h-6 w-px bg-line" aria-hidden="true" />
          <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
        </div>

        {/* Controles móvil */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-accent-soft"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menú desplegable móvil */}
      {open && (
        <div id="menu-movil" className="border-t border-line bg-bg md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-ink hover:bg-accent-soft"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
