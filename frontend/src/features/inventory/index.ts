/**
 * @feature inventory
 *
 * Feature de Inventario — gestión de stock y movimientos.
 *
 * Estructura interna:
 *  ├── components/   → UI específica del inventario (tablas, filtros, formularios)
 *  ├── hooks/        → useInventory, useStockMovements
 *  ├── services/     → inventoryService (llamadas HTTP)
 *  ├── store/        → Zustand store del inventario
 *  └── types/        → Tipos extendidos específicos del feature
 *
 * Regla de dependencias (FSD):
 *  ✅ Puede importar desde: @shared, @entities
 *  ❌ NO puede importar desde: otros features (@features/sales, etc.)
 *  ❌ NO puede importar desde: @pages, @app
 */

// Aquí se exporta la API pública del feature.
// Los pages solo importan desde este index, nunca desde subcarpetas internas.

// Ejemplo de exports futuros:
// export { InventoryTable } from './components/InventoryTable/InventoryTable'
// export { StockMovementsPanel } from './components/StockMovementsPanel'
// export { useInventory } from './hooks/useInventory'
// export { useInventoryStore } from './store/inventoryStore'
