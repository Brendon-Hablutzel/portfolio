import { useEffect, useState } from 'react'

export type ThemePreference = 'light' | 'dark' | 'system'

// the inline script in Layout.astro reads this key too, so keep them in sync
const STORAGE_KEY = 'theme'

const DARK_QUERY = '(prefers-color-scheme: dark)'

function loadPreference(): ThemePreference {
  const stored = localStorage.getItem(STORAGE_KEY)

  if (stored === 'light' || stored === 'dark') {
    return stored
  }

  return 'system'
}

export function useTheme() {
  const [preference, setPreference] = useState(loadPreference)

  // follows changes to the system setting
  useEffect(() => {
    const mediaQuery = window.matchMedia(DARK_QUERY)

    function applyTheme() {
      const dark =
        preference === 'dark' || (preference === 'system' && mediaQuery.matches)

      document.documentElement.classList.toggle('dark', dark)
    }

    applyTheme()
    mediaQuery.addEventListener('change', applyTheme)

    return () => mediaQuery.removeEventListener('change', applyTheme)
  }, [preference])

  // follows the preference made in other tabs
  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY) {
        setPreference(loadPreference())
      }
    }

    window.addEventListener('storage', handleStorage)

    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  function choosePreference(next: ThemePreference) {
    localStorage.setItem(STORAGE_KEY, next)
    setPreference(next)
  }

  return [preference, choosePreference] as const
}
