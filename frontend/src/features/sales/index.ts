/**
 * @feature sales
 *
 * Feature de Ventas — registro de ventas, carrito y historial.
 *
 * Estructura interna:
 *  ├── components/   → SaleForm, SaleCart, SaleHistory, SaleDetail
 *  ├── hooks/        → useSales, useSaleCart, useSaleFilters
 *  ├── services/     → salesService (llamadas HTTP)
 *  ├── store/        → Zustand store del carrito de venta activo
 *  └── types/        → Tipos extendidos específicos del feature
 *
 * Regla de dependencias (FSD):
 *  ✅ Puede importar desde: @shared, @entities
 *  ❌ NO puede importar desde: otros features (@features/inventory, etc.)
 */

// Exports futuros:
// export { SaleCart } from './components/SaleCart/SaleCart'
// export { SaleHistory } from './components/SaleHistory/SaleHistory'
// export { useSaleCart } from './hooks/useSaleCart'
// export { useSalesStore } from './store/salesStore'
