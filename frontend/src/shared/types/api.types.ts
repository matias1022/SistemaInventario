/**
 * @layer shared/types
 *
 * Tipos globales de API que todos los features comparten.
 * Define el contrato base que debe respetar cualquier respuesta del servidor.
 *
 * Principio aplicado:
 *  - Interface Segregation: contratos mínimos y específicos, no objetos god.
 *  - Dependency Inversion: los services dependen de estas interfaces, no de implementaciones.
 */

// ─── Wrapper genérico de respuesta de API ─────────────────────────────────────

export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

// ─── Respuesta paginada ───────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// ─── Parámetros de paginación ─────────────────────────────────────────────────

export interface PaginationParams {
  page: number
  pageSize: number
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

// ─── Error de API ─────────────────────────────────────────────────────────────

export interface ApiError {
  message: string
  code: string
  statusCode: number
  details?: Record<string, string[]>   // Errores de validación por campo
}

// ─── Estado asíncrono genérico ────────────────────────────────────────────────

export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: ApiError }

// ─── Utilidades de tipo ───────────────────────────────────────────────────────

/** Hace que todas las propiedades de T sean opcionales y anulables */
export type Nullable<T> = { [K in keyof T]: T[K] | null }

/** Extrae las keys de T cuyo valor es de tipo V */
export type KeysOfType<T, V> = {
  [K in keyof T]-?: T[K] extends V ? K : never
}[keyof T]

/** Tipo para el ID de cualquier entidad */
export type EntityId = string
