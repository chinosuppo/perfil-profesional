import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react'
import { contact } from '../data/projects'
import { LinkedinIcon } from './icons'

/** Copia texto al portapapeles (con fallback para navegadores sin Clipboard API) */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}

const cardBase = 'avoid-break group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm'
// Solo las tarjetas que son enlaces responden al puntero (la de email no es un enlace)
const cardLink = `${cardBase} transition motion-safe:hover:-translate-y-0.5 hover:border-accent-2/60 hover:shadow-lg`

function CardHeader({ icon: Icon, title, value }) {
  return (
    <>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-5 font-semibold text-ink">{title}</p>
      <p className="mt-1 text-sm break-all text-muted">{value}</p>
    </>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const handleCopy = async () => {
    if (await copyToClipboard(contact.email)) setCopied(true)
  }

  const waLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`

  return (
    <section id="contacto" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">Contacto</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl">
            ¿Tenés un proceso para ordenar o datos para aprovechar?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Conversemos sobre proyectos, consultoría o la incorporación a equipos de operaciones y datos. Respondo
            dentro de las 24 horas hábiles.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {/* LinkedIn */}
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={cardLink}>
            <CardHeader icon={LinkedinIcon} title="LinkedIn" value={contact.linkedinLabel} />
            <span className="no-print mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
              Ver perfil
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          {/* Email */}
          <div className={cardBase}>
            <CardHeader icon={Mail} title="Correo electrónico" value={contact.email} />
            <div className="no-print mt-auto flex flex-wrap gap-2 pt-6">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-on-accent transition hover:opacity-90"
              >
                Escribir
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-semibold transition ${
                  copied
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-line text-ink hover:border-accent-2 hover:text-accent-2'
                }`}
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? '¡Copiado!' : 'Copiar email'}
              </button>
            </div>
          </div>

          {/* WhatsApp */}
          <a href={waLink} target="_blank" rel="noopener noreferrer" className={cardLink}>
            <CardHeader icon={MessageCircle} title="WhatsApp" value={contact.whatsappLabel} />
            <span className="no-print mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
              Enviar mensaje
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
