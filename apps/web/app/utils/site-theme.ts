export const SITE_THEMES = ['system', 'light', 'dark'] as const

export type SiteTheme = (typeof SITE_THEMES)[number]

export const SITE_THEME_STORAGE_KEY = 'neoverse-slides-theme'

/**
 * Neoverse UI resolves `system` through media queries, so the attribute keeps
 * the preference instead of the resolved light/dark value.
 */
export const SITE_THEME_ATTRIBUTE = 'data-theme'

const persistedThemes: SiteTheme[] = SITE_THEMES.filter((theme) => theme !== 'system')

export function isSiteTheme(value: unknown): value is SiteTheme {
  return typeof value === 'string' && (SITE_THEMES as readonly string[]).includes(value)
}

/**
 * Runs before first paint so the attribute exists before the stylesheet applies.
 * Values and keys come from the constants above instead of being repeated.
 */
export const SITE_THEME_INIT_SCRIPT = `(function () {
  var persisted = ${JSON.stringify(persistedThemes)};
  var theme = 'system';
  try {
    var saved = localStorage.getItem('${SITE_THEME_STORAGE_KEY}');
    if (persisted.indexOf(saved) !== -1) theme = saved;
  } catch {}
  document.documentElement.setAttribute('${SITE_THEME_ATTRIBUTE}', theme);
})();`
