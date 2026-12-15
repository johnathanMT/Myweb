import { useCallback, useEffect, useState } from 'react'

// ── Light / Dark theme (Tokyo Urban) ──────────────────────────────────────────
// Single source of truth: a `data-theme` attribute on <html>. The whole palette
// is driven by CSS variables (see index.css), so flipping this attribute reskins
// the site instantly. Light is the default for everyone; an explicit choice (via
// the toggle) is pinned in localStorage and wins from then on.
export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'mtn_theme'

function readPinned(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* private mode / blocked storage */ }
  return null
}

export function getInitialTheme(): Theme {
  return readPinned() ?? 'light'
}

// Apply a theme to the document (attribute + browser UI chrome colour).
export function applyTheme(theme: Theme): void {
  const root = document.documentElement
  root.setAttribute('data-theme', theme)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'light' ? '#FBFBFA' : '#0F1114')
}

export interface UseThemeResult {
  theme: Theme
  setTheme: (t: Theme) => void
  toggle: () => void
}

export default function useTheme(): UseThemeResult {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)

  // Reflect the active theme to the DOM.
  useEffect(() => { applyTheme(theme) }, [theme])

  // Persist only on an explicit choice, so the site default can still change later.
  const pin = (t: Theme): void => { try { localStorage.setItem(STORAGE_KEY, t) } catch { /* ignore */ } }

  const setTheme = useCallback((t: Theme): void => {
    const next: Theme = t === 'light' ? 'light' : 'dark'
    pin(next); setThemeState(next)
  }, [])

  const toggle = useCallback((): void => {
    setThemeState((t) => { const next: Theme = t === 'light' ? 'dark' : 'light'; pin(next); return next })
  }, [])

  return { theme, setTheme, toggle }
}
