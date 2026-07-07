/**
 * @feature inventory/store
 *
 * Estado global del feature de inventario usando Zustand.
 *
 * Principio aplicado:
 *  - Single Responsibility: este store solo maneja estado de inventario.
 *  - Separation of Concerns: el store no hace llamadas HTTP, solo gestiona estado.
 *    Las llamadas HTTP se hacen en los hooks, que luego actualizan el store.
 */

import { create } from 'zustand'
import { type Product } from '@entities/product'
import { type InventoryFilters } from '../types'

interface InventoryState {
  products: Product[]
  selectedProduct: Product | null
  filters: InventoryFilters
  isLoading: boolean
  error: string | null

  // Actions
  setProducts: (products: Product[]) => void
  setSelectedProduct: (product: Product | null) => void
  setFilters: (filters: Partial<InventoryFilters>) => void
  setLoading: (isLoading: boolean) => void
  setError: (error: string | null) => void
  resetFilters: () => void
}

const DEFAULT_FILTERS: InventoryFilters = {
  search: '',
  category: 'all',
  stockStatus: 'all',
  sortBy: 'name',
  sortOrder: 'asc',
}

export const useInventoryStore = create<InventoryState>((set) => ({
  products: [],
  selectedProduct: null,
  filters: DEFAULT_FILTERS,
  isLoading: false,
  error: null,

  setProducts: (products) => set({ products }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
}))
