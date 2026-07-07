/**
 * @entity User
 *
 * Modelo de dominio puro para Usuario / Sesión.
 * Representa al usuario autenticado en la app.
 */

// ─── Tipos base ───────────────────────────────────────────────────────────────

export type UserId = string

export type UserRole = 'admin' | 'manager' | 'cashier' | 'viewer'

export interface User {
  id: UserId
  name: string
  email: string
  role: UserRole
  avatarUrl?: string
  isActive: boolean
  createdAt: string     // ISO 8601
}

// ─── DTO para autenticación ───────────────────────────────────────────────────

export interface LoginDTO {
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
}

// ─── Utilidades de dominio ────────────────────────────────────────────────────

/** Verifica si un usuario tiene un rol con acceso de escritura */
export function canWrite(user: User): boolean {
  return user.role === 'admin' || user.role === 'manager' || user.role === 'cashier'
}

/** Verifica si un usuario tiene acceso de administración */
export function isAdmin(user: User): boolean {
  return user.role === 'admin'
}

/** Retorna las iniciales del nombre para el avatar */
export function getUserInitials(user: User): string {
  return user.name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')
}
