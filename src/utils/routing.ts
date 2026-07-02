import type { Language } from '../config/translations'

export type RouteMode = 'english' | 'arabic'

function normalizedPath(): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  let path = window.location.pathname
  if (base && path.startsWith(base)) {
    path = path.slice(base.length) || '/'
  }
  return path.replace(/\/$/, '') || '/'
}

export function getRouteMode(): RouteMode {
  return normalizedPath() === '/ar' ? 'arabic' : 'english'
}

export function getLanguageFromRoute(): Language {
  return getRouteMode() === 'arabic' ? 'ar' : 'en'
}

export function showLanguageSwitcher(): boolean {
  return getRouteMode() === 'english'
}

export function navigateToArabic(): void {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  window.location.href = `${base}/ar`
}

export function navigateToEnglish(): void {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  window.location.href = base || '/'
}
