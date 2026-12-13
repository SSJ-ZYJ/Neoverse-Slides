import {
  isSiteTheme,
  SITE_THEME_ATTRIBUTE,
  SITE_THEME_STORAGE_KEY,
  type SiteTheme,
} from '~/utils/site-theme'

export function useSiteTheme() {
  const preference = useState<SiteTheme>('site-theme', () => 'system')

  function initializeTheme() {
    if (!import.meta.client) return

    let saved: unknown = document.documentElement.getAttribute(SITE_THEME_ATTRIBUTE)
    try {
      saved = localStorage.getItem(SITE_THEME_STORAGE_KEY)
    } catch {}
    applyTheme(isSiteTheme(saved) ? saved : 'system')
  }

  function applyTheme(value: SiteTheme) {
    preference.value = value
    document.documentElement.setAttribute(SITE_THEME_ATTRIBUTE, value)
  }

  function setTheme(value: string) {
    if (!import.meta.client || !isSiteTheme(value)) return

    applyTheme(value)

    try {
      if (value === 'system') localStorage.removeItem(SITE_THEME_STORAGE_KEY)
      else localStorage.setItem(SITE_THEME_STORAGE_KEY, value)
    } catch {}
  }

  return { preference, initializeTheme, setTheme }
}
