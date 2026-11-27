import { useCallback, useState } from 'react'
import {
  AlertTriangle,
  ExternalLink,
  Globe,
  Info,
  Lightbulb,
  Lock,
  PlayCircle,
  Radio,
  TrendingUp,
} from 'lucide-react'
import { PROFILES, projects } from '../data/projects'
import Modal from './Modal'

/* Badge según el tipo de proyecto */
const VISIBILITY = {
  private: { icon: Lock, className: 'text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25' },
  live: { icon: Radio, className: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25' },
  public: { icon: Globe, className: 'text-accent-2 bg-accent-soft border-accent-2/25' },
}

/* Bloques Problema → Solución → Impacto */
const STEPS = [
  { key: 'problem', label: 'Problema', icon: AlertTriangle },
  { key: 'solution', label: 'Solución', icon: Lightbulb },
  { key: 'impact', label: 'Impacto', icon: TrendingUp },
]

function ProjectCard({ project, onOpen }) {
  const vis = VISIBILITY[project.visibility] ?? VISIBILITY.public
  const VisIcon = vis.icon

  return (
    <article className="avoid-break flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${vis.className}`}
        >
          <VisIcon className="h-3.5 w-3.5" />
          {project.type}
        </span>
        {project.categories.map((c) => (
          <span key={c} className="text-xs font-medium text-muted">
            #{PROFILES[c]?.shortLabel ?? c}
          </span>
        ))}
      </div>

      <h3 className="mt-4 text-xl leading-snug font-semibold text-ink">{project.title}</h3>
      {project.note && <p className="mt-1 text-xs text-muted italic">{project.note}</p>}

      {/* Problema → Solución → Impacto */}
      <ol className="mt-5 flex-1 space-y-4">
        {STEPS.map(({ key, label, icon: Icon }, i) => (
          <li key={key} className="relative flex gap-3">
            <div className="flex flex-col items-center">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                <Icon className="h-4 w-4" />
              </span>
              {i < STEPS.length - 1 && <span className="mt-1 w-px flex-1 bg-line" aria-hidden="true" />}
            </div>
            <div className="pb-1">
              <p className="text-xs font-semibold tracking-wider text-accent-2 uppercase">{label}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{project[key]}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* Herramientas */}
      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Herramientas utilizadas">
        {project.tools.map((t) => (
          <li key={t} className="rounded-md border border-line bg-surface-2 px-2 py-1 text-xs font-medium text-ink">
            {t}
          </li>
        ))}
      </ul>

      {/* Acciones */}
      <div className="no-print mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
        {project.actions.map((action, i) => {
          const primary = i === 0
          const base =
            'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2'
          const style = primary
            ? 'bg-accent text-on-accent hover:opacity-90'
            : 'border border-line text-ink hover:border-accent-2 hover:text-accent-2'

          if (action.type === 'link') {
            return (
              <a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${base} ${style}`}
              >
                {action.label}
                <ExternalLink className="h-4 w-4" />
              </a>
            )
          }
          const Icon = action.type === 'video' ? PlayCircle : Info
          return (
            <button
              key={action.label}
              type="button"
              onClick={() => onOpen(project, action.type)}
              className={`${base} ${style}`}
            >
              <Icon className="h-4 w-4" />
              {action.label}
            </button>
          )
        })}
      </div>

      {/* En la impresión se muestran los links como texto */}
      {project.actions.some((a) => a.type === 'link') && (
        <p className="print-only mt-3 text-xs text-muted">
          {project.actions
            .filter((a) => a.type === 'link')
            .map((a) => a.href)
            .join(' · ')}
        </p>
      )}
    </article>
  )
}

/* Reproductor: YouTube si hay youtubeId, si no un <video> local */
function VideoPlayer({ video, title }) {
  if (video?.youtubeId) {
    return (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    )
  }
  return (
    <video className="h-full w-full bg-black object-contain" controls playsInline preload="metadata" poster={video?.poster || undefined}>
      <source src={video?.src} type="video/mp4" />
      Tu navegador no soporta la reproducción de video.
    </video>
  )
}

function Highlights({ items }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-3">
      {items.map((h, i) => (
        <li key={h.title} className="rounded-xl border border-line bg-surface-2 p-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-on-accent">
            {i + 1}
          </span>
          <p className="mt-3 text-sm font-semibold text-ink">{h.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{h.text}</p>
        </li>
      ))}
    </ol>
  )
}

export default function Projects({ perfil }) {
  const [modal, setModal] = useState(null) // { project, type }

  const visible = perfil === 'todos' ? projects : projects.filter((p) => p.categories.includes(perfil))
  // Referencia estable: el efecto de Modal depende de onClose y no debe re-ejecutarse en cada render
  const close = useCallback(() => setModal(null), [])

  return (
    <section id="proyectos" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">Casos de estudio</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Proyectos con resultados concretos
            </h2>
          </div>
          <p className="text-sm text-muted">
            Mostrando <span className="font-semibold text-ink">{visible.length}</span> de {projects.length} ·{' '}
            {PROFILES[perfil].label}
          </p>
        </div>

        <div key={perfil} className="mt-10 grid gap-6 motion-safe:animate-[fadeIn_.35s_ease] md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={(project, type) => setModal({ project, type })} />
          ))}
        </div>
      </div>

      {/* Modal de video / detalles */}
      <Modal
        open={!!modal}
        onClose={close}
        title={modal?.type === 'video' ? `Demostración · ${modal?.project.title}` : modal?.project.modalTitle}
        subtitle={modal?.type === 'video' ? modal?.project.type : modal?.project.title}
        size={modal?.type === 'video' ? 'xl' : 'lg'}
      >
        {modal && (
          <div className="space-y-6">
            {modal.type === 'video' && (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-line bg-black">
                <VideoPlayer video={modal.project.video} title={modal.project.title} />
              </div>
            )}
            {modal.type === 'details' && (
              <p className="text-sm leading-relaxed text-muted">{modal.project.solution}</p>
            )}
            {modal.project.highlights && <Highlights items={modal.project.highlights} />}
          </div>
        )}
      </Modal>
    </section>
  )
}
