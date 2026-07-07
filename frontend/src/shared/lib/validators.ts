/**
 * @layer shared/lib/validators
 *
 * Esquemas de validación Zod reutilizables.
 * Zod permite inferir tipos TS directamente del esquema → una sola fuente de verdad.
 *
 * Principio aplicado:
 *  - DRY: los esquemas se definen una vez y se reusan en forms y en la API.
 *  - Open/Closed: nuevos esquemas se agregan sin modificar los existentes.
 */

import { z } from 'zod'

// ─── Primitivos reutilizables ─────────────────────────────────────────────────

export const emailSchema = z
  .string()
  .min(1, 'El email es requerido')
  .email('El email no es válido')

export const passwordSchema = z
  .string()
  .min(8, 'La contraseña debe tener al menos 8 caracteres')
  .max(100, 'La contraseña es demasiado larga')

export const positiveNumberSchema = z
  .number({ invalid_type_error: 'Debe ser un número' })
  .positive('Debe ser mayor a 0')

export const nonNegativeNumberSchema = z
  .number({ invalid_type_error: 'Debe ser un número' })
  .min(0, 'No puede ser negativo')

export const requiredStringSchema = (fieldName = 'Campo') =>
  z.string().min(1, `${fieldName} es requerido`)

// ─── Esquema de Login ─────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

export type LoginFormValues = z.infer<typeof loginSchema>

// ─── Esquema de Producto ──────────────────────────────────────────────────────

export const productSchema = z.object({
  name:        requiredStringSchema('El nombre'),
  description: z.string().max(500, 'Máximo 500 caracteres'),
  sku:         requiredStringSchema('El SKU'),
  category:    z.enum(['electronics', 'clothing', 'food', 'tools', 'other']),
  unitPrice:   positiveNumberSchema,
  costPrice:   positiveNumberSchema,
  stock:       nonNegativeNumberSchema.int('Debe ser un número entero'),
  minStock:    nonNegativeNumberSchema.int('Debe ser un número entero'),
  imageUrl:    z.string().url('URL inválida').optional().or(z.literal('')),
  isActive:    z.boolean().default(true),
})

export type ProductFormValues = z.infer<typeof productSchema>

// ─── Esquema de Venta ─────────────────────────────────────────────────────────

export const saleItemSchema = z.object({
  productId:   z.string().min(1, 'Selecciona un producto'),
  productName: z.string(),
  productSku:  z.string(),
  quantity:    positiveNumberSchema.int('Debe ser entero'),
  unitPrice:   positiveNumberSchema,
  subtotal:    positiveNumberSchema,
})

export const saleSchema = z.object({
  items:         z.array(saleItemSchema).min(1, 'Agrega al menos un producto'),
  discount:      nonNegativeNumberSchema.default(0),
  tax:           nonNegativeNumberSchema.default(0),
  paymentMethod: z.enum(['cash', 'card', 'transfer', 'other']),
  customerId:    z.string().optional(),
  notes:         z.string().max(500).optional(),
})

export type SaleFormValues = z.infer<typeof saleSchema>
