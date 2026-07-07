/**
 * @layer shared/constants
 *
 * Constantes globales de la aplicación.
 * Centralizar aquí evita magic strings y números hardcodeados en los features.
 *
 * Principio aplicado:
 *  - DRY: un solo lugar para cambiar valores críticos como la URL de la API.
 */

// ─── Entorno y API ────────────────────────────────────────────────────────────

export const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'

export const API_TIMEOUT_MS = 10_000   // 10 segundos

// ─── Paginación ───────────────────────────────────────────────────────────────

export const DEFAULT_PAGE_SIZE = 20
export const DEFAULT_PAGE = 1

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const

// ─── UI ───────────────────────────────────────────────────────────────────────

export const APP_NAME = 'SistemaInventario'
export const APP_VERSION = '1.0.0'

// Delays para feedback visual (ms)
export const TOAST_DURATION_MS = 3_000
export const DEBOUNCE_SEARCH_MS = 300

// ─── Rutas ────────────────────────────────────────────────────────────────────

export const ROUTES = {
  DASHBOARD:  '/dashboard',
  INVENTORY:  '/inventory',
  SALES:      '/sales',
  PRODUCTS:   '/products',
  LOGIN:      '/login',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

// ─── Local Storage keys ───────────────────────────────────────────────────────

export const STORAGE_KEYS = {
  AUTH_TOKEN:     'si:auth_token',
  REFRESH_TOKEN:  'si:refresh_token',
  USER_PREFS:     'si:user_preferences',
} as const
