/**
 * @entity Product
 *
 * Modelo de dominio puro para Producto.
 * Esta capa NO contiene lógica de UI ni de API.
 * Es la fuente de verdad del tipo Product en toda la app.
 *
 * Principio aplicado:
 *  - Single Responsibility: solo define el modelo de datos del producto.
 *  - Liskov Substitution: los features extienden este tipo, no lo modifican.
 */

// ─── Tipos base ───────────────────────────────────────────────────────────────

export type ProductId = string

export type ProductCategory =
  | 'electronics'
  | 'clothing'
  | 'food'
  | 'tools'
  | 'other'

export interface Product {
  id: ProductId
  name: string
  description: string
  sku: string              // Stock Keeping Unit — código único
  category: ProductCategory
  unitPrice: number        // Precio de venta unitario
  costPrice: number        // Precio de costo
  stock: number            // Cantidad en inventario
  minStock: number         // Alerta de stock mínimo
  imageUrl?: string
  isActive: boolean
  createdAt: string        // ISO 8601
  updatedAt: string        // ISO 8601
}

// ─── DTO para crear un producto ───────────────────────────────────────────────

export type CreateProductDTO = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>

// ─── DTO para actualizar un producto ─────────────────────────────────────────

export type UpdateProductDTO = Partial<CreateProductDTO>

// ─── Utilidades de dominio ────────────────────────────────────────────────────

/** Calcula el margen de ganancia en porcentaje */
export function calculateMargin(product: Product): number {
  if (product.costPrice === 0) return 100
  return ((product.unitPrice - product.costPrice) / product.costPrice) * 100
}

/** Determina si el stock está por debajo del mínimo */
export function isLowStock(product: Product): boolean {
  return product.stock <= product.minStock
}

/** Determina si el producto está sin stock */
export function isOutOfStock(product: Product): boolean {
  return product.stock === 0
}
