import { useEffect, useState } from 'react'

export const THEMES = [
  {
    id: 'dark',
    label: 'Dark',
    swatch: '#0b1220',
    accent: '#ff5a1f',
    themeColor: '#0b1220',
    colorScheme: 'dark',
    sceneBg: '#070b16',
    dust: 'stars',
  },
  {
    id: 'light',
    label: 'Light',
    swatch: '#f4f6fa',
    accent: '#e84e14',
    themeColor: '#f4f6fa',
    colorScheme: 'light',
    sceneBg: '#e8edf5',
    dust: 'mixed',
  },
  {
    id: 'ocean',
    label: 'Ocean',
    swatch: '#062a35',
    accent: '#14b8a6',
    themeColor: '#062a35',
    colorScheme: 'dark',
    sceneBg: '#041f28',
    dust: 'stars',
  },
  {
    id: 'ember',
    label: 'Ember',
    swatch: '#1a100c',
    accent: '#ff6b2c',
    themeColor: '#1a100c',
    colorScheme: 'dark',
    sceneBg: '#140c09',
    dust: 'fire',
  },
]

const STORAGE_KEY = 'portfolio-theme'
const THEME_IDS = THEMES.map((theme) => theme.id)

function getPreferredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (THEME_IDS.includes(saved)) return saved
  } catch {
    /* ignore */
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export function getThemeMeta(themeId) {
  return THEMES.find((theme) => theme.id === themeId) || THEMES[0]
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return getPreferredTheme()
  })

  useEffect(() => {
    const meta = getThemeMeta(theme)
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = meta.colorScheme
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.setAttribute('content', meta.themeColor)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  function cycleTheme() {
    setTheme((current) => {
      const index = THEME_IDS.indexOf(current)
      return THEME_IDS[(index + 1) % THEME_IDS.length]
    })
  }

  return {
    theme,
    setTheme,
    cycleTheme,
    themes: THEMES,
    meta: getThemeMeta(theme),
    isLight: theme === 'light',
  }
}
