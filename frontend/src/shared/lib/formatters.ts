/**
 * @layer shared/lib/formatters
 *
 * Funciones puras de formateo para mostrar datos en la UI.
 * Son funciones puras (sin side effects) y completamente testeables.
 *
 * Principio aplicado:
 *  - Single Responsibility: cada función hace exactamente una cosa.
 *  - Funciones puras: mismo input → mismo output, sin dependencias externas.
 */

// ─── Moneda ───────────────────────────────────────────────────────────────────

/**
 * Formatea un número como moneda local.
 * @example formatCurrency(1234.5) → "$1,234.50"
 */
export function formatCurrency(
  amount: number,
  currency = 'ARS',
  locale = 'es-AR',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Formatea un porcentaje.
 * @example formatPercent(0.15) → "15.00%"
 */
export function formatPercent(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`
}

// ─── Fechas ───────────────────────────────────────────────────────────────────

/**
 * Formatea una fecha ISO en formato local legible.
 * @example formatDate("2024-01-15T10:30:00Z") → "15/01/2024"
 */
export function formatDate(isoString: string, locale = 'es-AR'): string {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(isoString))
}

/**
 * Formatea una fecha ISO con hora.
 * @example formatDateTime("2024-01-15T10:30:00Z") → "15/01/2024, 10:30"
 */
export function formatDateTime(isoString: string, locale = 'es-AR'): string {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoString))
}

/**
 * Retorna una descripción relativa del tiempo.
 * @example formatRelativeTime("2024-01-15T10:30:00Z") → "hace 3 días"
 */
export function formatRelativeTime(isoString: string, locale = 'es-AR'): string {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  const diff = (new Date(isoString).getTime() - Date.now()) / 1000

  const thresholds: Array<[number, Intl.RelativeTimeFormatUnit]> = [
    [60, 'seconds'],
    [3600, 'minutes'],
    [86400, 'hours'],
    [604800, 'days'],
    [2592000, 'weeks'],
    [31536000, 'months'],
  ]

  for (const [threshold, unit] of thresholds) {
    if (Math.abs(diff) < threshold) {
      const divisor = thresholds[thresholds.indexOf([threshold, unit]) - 1]?.[0] ?? 1
      return rtf.format(Math.round(diff / divisor), unit)
    }
  }

  return rtf.format(Math.round(diff / 31536000), 'years')
}

// ─── Números ─────────────────────────────────────────────────────────────────

/**
 * Formatea un número con separadores de miles.
 * @example formatNumber(1234567) → "1,234,567"
 */
export function formatNumber(value: number, locale = 'es-AR'): string {
  return new Intl.NumberFormat(locale).format(value)
}

// ─── Texto ────────────────────────────────────────────────────────────────────

/**
 * Trunca un texto a un máximo de caracteres.
 * @example truncate("Hola mundo cruel", 10) → "Hola mundo..."
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}...`
}

/**
 * Convierte un string a slug URL-friendly.
 * @example toSlug("Hola Mundo 123") → "hola-mundo-123"
 */
export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .trim()
}
