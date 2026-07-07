/**
 * @entity Sale
 *
 * Modelo de dominio puro para Venta.
 * Representa una transacción de venta completa.
 *
 * Principio aplicado:
 *  - Single Responsibility: solo define el modelo de datos de venta.
 */

import { type ProductId } from '@entities/product'

// ─── Tipos base ───────────────────────────────────────────────────────────────

export type SaleId = string

export type SaleStatus = 'pending' | 'completed' | 'cancelled' | 'refunded'

export type PaymentMethod = 'cash' | 'card' | 'transfer' | 'other'

export interface SaleItem {
  productId: ProductId
  productName: string    // Desnormalizado — preserva el nombre al momento de venta
  productSku: string
  quantity: number
  unitPrice: number      // Precio al momento de la venta (puede diferir del actual)
  subtotal: number       // quantity * unitPrice
}

export interface Sale {
  id: SaleId
  items: SaleItem[]
  subtotal: number       // Suma de todos los subtotales
  discount: number       // Descuento aplicado (valor absoluto)
  tax: number            // IVA / impuesto aplicado
  total: number          // subtotal - discount + tax
  status: SaleStatus
  paymentMethod: PaymentMethod
  customerId?: string    // Referencia opcional a un cliente
  notes?: string
  createdAt: string      // ISO 8601
  updatedAt: string      // ISO 8601
}

// ─── DTOs ─────────────────────────────────────────────────────────────────────

export type CreateSaleDTO = Omit<Sale, 'id' | 'createdAt' | 'updatedAt' | 'status'>

// ─── Utilidades de dominio ────────────────────────────────────────────────────

/** Calcula el total de unidades vendidas en una venta */
export function getTotalUnits(sale: Sale): number {
  return sale.items.reduce((acc, item) => acc + item.quantity, 0)
}

/** Determina si una venta puede ser cancelada */
export function isCancellable(sale: Sale): boolean {
  return sale.status === 'pending' || sale.status === 'completed'
}
