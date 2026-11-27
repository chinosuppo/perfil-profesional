import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'
const media = () => window.matchMedia('(prefers-color-scheme: dark)')

/** Preferencia elegida manualmente ('light' | 'dark'), o null si nunca se tocó el switch */
function getStoredTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

/**
 * Maneja el tema claro/oscuro.
 * - Por defecto sigue el tema del sistema operativo (y se actualiza si cambia).
 * - Si la persona usa el switch, su elección se guarda en localStorage y tiene prioridad.
 * - El script inline de index.html aplica la clase antes del render (sin parpadeo).
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => getStoredTheme() ?? (media().matches ? 'dark' : 'light'))

  // Aplica la clase .dark en <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Mientras no haya elección manual, acompaña los cambios del sistema
  useEffect(() => {
    const mq = media()
    const onChange = (e) => {
      if (!getStoredTheme()) setTheme(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* localStorage no disponible (modo privado): se ignora */
      }
      return next
    })
  }, [])

  return { theme, toggleTheme }
}
