/**
 * @feature inventory/services
 *
 * Servicio HTTP del feature de inventario.
 * Encapsula todas las llamadas a la API relacionadas con stock.
 *
 * Principio aplicado:
 *  - Dependency Inversion: el servicio depende de la interfaz ApiResponse,
 *    no de la implementación concreta de axios.
 *  - Single Responsibility: solo maneja comunicación HTTP, no estado.
 */

import axios from 'axios'
import { API_BASE_URL } from '@shared/constants'
import { type ApiResponse, type PaginatedResponse, type PaginationParams } from '@shared/types/api.types'
import { type Product, type CreateProductDTO, type UpdateProductDTO } from '@entities/product'
import { type StockMovement } from '../types'

// Instancia de axios pre-configurada (luego se moverá a shared/lib/httpClient)
const http = axios.create({ baseURL: API_BASE_URL })

export const inventoryService = {
  /** Obtiene la lista paginada de productos en inventario */
  getProducts: async (params: PaginationParams): Promise<PaginatedResponse<Product>> => {
    const { data } = await http.get<PaginatedResponse<Product>>('/inventory', { params })
    return data
  },

  /** Obtiene un producto por ID */
  getProductById: async (id: string): Promise<Product> => {
    const { data } = await http.get<ApiResponse<Product>>(`/inventory/${id}`)
    return data.data
  },

  /** Crea un nuevo producto */
  createProduct: async (dto: CreateProductDTO): Promise<Product> => {
    const { data } = await http.post<ApiResponse<Product>>('/inventory', dto)
    return data.data
  },

  /** Actualiza un producto existente */
  updateProduct: async (id: string, dto: UpdateProductDTO): Promise<Product> => {
    const { data } = await http.patch<ApiResponse<Product>>(`/inventory/${id}`, dto)
    return data.data
  },

  /** Elimina (o desactiva) un producto */
  deleteProduct: async (id: string): Promise<void> => {
    await http.delete(`/inventory/${id}`)
  },

  /** Obtiene los movimientos de stock de un producto */
  getStockMovements: async (productId: string): Promise<StockMovement[]> => {
    const { data } = await http.get<ApiResponse<StockMovement[]>>(
      `/inventory/${productId}/movements`,
    )
    return data.data
  },
}
