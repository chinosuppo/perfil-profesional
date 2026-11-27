import { ArrowUpRight, Check } from 'lucide-react'
import { datoSur } from '../data/projects'

/** Banner destacado de ancho completo para la consultora Dato Sur */
export default function DatoSur() {
  return (
    <section id="dato-sur" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="avoid-break relative overflow-hidden rounded-3xl bg-[#0F1E4A] text-white shadow-xl ring-1 ring-white/10 dark:bg-[#0C1A33] dark:ring-sky-400/20">
          {/* Decoración */}
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-sky-500/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent_60%)]"
          />

          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-3">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-sky-300 uppercase ring-1 ring-white/15">
                Mi consultora
              </p>
              <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{datoSur.name}</h2>
              <p className="mt-2 text-lg font-medium text-sky-200">{datoSur.tagline}</p>
              <p className="mt-5 max-w-xl leading-relaxed text-slate-300">{datoSur.description}</p>

              <a
                href={datoSur.url}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print mt-8 inline-flex items-center gap-2 rounded-lg bg-sky-400 px-6 py-3 text-sm font-semibold text-[#0B1120] shadow-lg shadow-sky-500/20 transition hover:bg-sky-300"
              >
                Visitar sitio de Dato Sur
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="print-only mt-4 text-sm">{datoSur.url}</p>
            </div>

            <ul className="flex flex-col gap-3 lg:col-span-2 lg:justify-center">
              {datoSur.services.map((s) => (
                <li key={s.title} className="flex gap-3 rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-400/20 text-sky-300">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="mt-0.5 text-sm text-slate-300">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
