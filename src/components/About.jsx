import { useState } from 'react'
import { BarChart3, Code2, Settings2, User } from 'lucide-react'
import { about, profile, skillGroups } from '../data/projects'

/* Íconos disponibles para los grupos de skills (ver skillGroups[].icon) */
const ICONS = { chart: BarChart3, code: Code2, ops: Settings2 }

/** Foto de perfil con placeholder limpio si /perfil.jpg no existe */
function ProfilePhoto() {
  const [error, setError] = useState(false)

  return (
    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface-2 sm:h-32 sm:w-32">
      {!error ? (
        <img
          src={profile.photo}
          alt={`Foto de ${profile.name}`}
          className="h-full w-full object-cover"
          onError={() => setError(true)}
          loading="lazy"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-muted">
          <User className="h-10 w-10" strokeWidth={1.5} />
          <span className="text-[10px] font-medium tracking-wide uppercase">perfil.jpg</span>
        </div>
      )}
    </div>
  )
}

export default function About() {
  return (
    <section id="trayectoria" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">Trayectoria</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">{about.title}</h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Columna izquierda: perfil */}
          <div className="avoid-break rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-5">
              <ProfilePhoto />
              <div>
                <p className="text-xl font-semibold text-ink">{profile.name}</p>
                <p className="mt-1 text-sm text-muted">{profile.role}</p>
                <p className="mt-0.5 text-sm text-muted">{profile.location}</p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-line pt-6">
              {about.highlights.map((h) => (
                <div key={h.value}>
                  <dt className="text-base font-bold text-accent sm:text-lg">{h.value}</dt>
                  <dd className="mt-0.5 text-xs leading-snug text-muted">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Columna derecha: ecosistema de trabajo */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-ink">Ecosistema de trabajo</h3>
            <p className="mt-1 text-sm text-muted">Organizado por capacidades, no por títulos.</p>

            <div className="mt-5 flex flex-1 flex-col gap-4">
              {skillGroups.map((g) => {
                const Icon = ICONS[g.icon] ?? Settings2
                return (
                  <div key={g.title} className="avoid-break flex-1 rounded-2xl border border-line bg-surface p-5 shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="font-semibold text-ink">{g.title}</p>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-line bg-surface-2 px-3 py-1 text-sm text-ink"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
