/**
 * @feature inventory/types
 *
 * Tipos extendidos específicos del feature de inventario.
 * Estos tipos extienden los de @entities/product pero agregan
 * preocupaciones propias del feature (filtros, movimientos, etc.)
 */

import { type Product } from '@entities/product'

// Filtros del panel de inventario
export interface InventoryFilters {
  search: string
  category: Product['category'] | 'all'
  stockStatus: 'all' | 'low' | 'out' | 'ok'
  sortBy: keyof Pick<Product, 'name' | 'stock' | 'updatedAt'>
  sortOrder: 'asc' | 'desc'
}

// Tipos de movimiento de stock
export type StockMovementType = 'purchase' | 'sale' | 'adjustment' | 'return'

export interface StockMovement {
  id: string
  productId: string
  type: StockMovementType
  quantity: number          // Positivo = entrada, Negativo = salida
  previousStock: number
  newStock: number
  reason?: string
  createdAt: string
}
