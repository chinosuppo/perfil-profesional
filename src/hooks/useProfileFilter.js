import { useCallback, useEffect, useState } from 'react'
import { PROFILES } from '../data/projects'

const PARAM = 'perfil'

/** Lee ?perfil= de la URL y devuelve una clave válida ('todos' si falta o es inválida). */
function readProfileFromUrl() {
  const value = new URLSearchParams(window.location.search).get(PARAM)?.toLowerCase()
  return value && PROFILES[value] ? value : 'todos'
}

/**
 * Sincroniza el enfoque activo con el parámetro de URL ?perfil=.
 * - Cambiar de enfoque actualiza la URL con pushState (sin recargar).
 * - Los botones Atrás/Adelante del navegador restauran el enfoque.
 */
export function useProfileFilter() {
  const [perfil, setPerfilState] = useState(readProfileFromUrl)

  useEffect(() => {
    const onPopState = () => setPerfilState(readProfileFromUrl())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const setPerfil = useCallback((next) => {
    const url = new URL(window.location.href)
    if (next === 'todos') url.searchParams.delete(PARAM)
    else url.searchParams.set(PARAM, next)
    if (url.href !== window.location.href) {
      window.history.pushState({ perfil: next }, '', url)
    }
    setPerfilState(next)
  }, [])

  return { perfil, setPerfil, profile: PROFILES[perfil] }
}
