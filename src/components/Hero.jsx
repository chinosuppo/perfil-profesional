import { ArrowRight, Printer } from 'lucide-react'
import { PROFILES } from '../data/projects'

/**
 * Hero con selector de enfoque sincronizado con ?perfil=
 * El párrafo de propuesta de valor cambia según el enfoque activo.
 */
export default function Hero({ perfil, onChangePerfil, onPrint }) {
  const active = PROFILES[perfil]

  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      {/* Fondo decorativo sutil (grilla) */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-4xl">
          {/* Etiqueta superior */}
          <p className="inline-flex flex-wrap items-center gap-x-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-2 uppercase sm:text-[13px]">
            <span>Consultoría Operativa</span>
            <span className="text-muted">•</span>
            <span>Análisis de Datos</span>
            <span className="text-muted">•</span>
            <span>Soluciones con IA</span>
          </p>

          <h1 className="mt-6 text-4xl leading-[1.1] font-bold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl">
            Transformo procesos operativos y datos complejos en{' '}
            <span className="text-accent">herramientas digitales funcionales.</span>
          </h1>

          {/* Propuesta de valor dinámica (key fuerza la animación al cambiar) */}
          <p
            key={perfil}
            className="mt-6 max-w-3xl text-lg leading-relaxed text-pretty text-muted motion-safe:animate-[fadeIn_.35s_ease] sm:text-xl"
          >
            {active.pitch}
          </p>

          {/* Selector de enfoque */}
          <div className="no-print mt-8">
            <p className="mb-3 text-xs font-semibold tracking-wider text-muted uppercase">Ver perfil enfocado en</p>
            <div
              role="group"
              aria-label="Enfoque del perfil"
              className="inline-flex w-full flex-wrap gap-2 rounded-xl border border-line bg-surface p-1.5 sm:w-auto"
            >
              {Object.values(PROFILES).map((p) => {
                const selected = p.key === perfil
                return (
                  <button
                    key={p.key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onChangePerfil(p.key)}
                    className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2 sm:flex-none ${
                      selected
                        ? 'bg-accent text-on-accent shadow-sm'
                        : 'text-muted hover:bg-accent-soft hover:text-ink'
                    }`}
                  >
                    {p.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* CTAs */}
          <div className="no-print mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-on-accent shadow-sm transition hover:opacity-90"
            >
              Conversemos
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:border-accent-2"
            >
              Ver casos de estudio
            </a>
            <button
              type="button"
              onClick={onPrint}
              title={`Imprimir o guardar como PDF — enfoque: ${active.label}`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-muted transition hover:text-ink"
            >
              <Printer className="h-4 w-4" />
              Imprimir / Guardar PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
