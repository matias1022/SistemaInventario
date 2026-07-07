/**
 * @feature products
 *
 * Feature de Productos — CRUD de productos del catálogo.
 *
 * Estructura interna:
 *  ├── components/   → ProductTable, ProductForm, ProductCard, ProductFilters
 *  ├── hooks/        → useProducts, useProductSearch, useProductMutations
 *  ├── services/     → productService (llamadas HTTP)
 *  ├── store/        → Zustand store de productos (lista + filtros)
 *  └── types/        → Tipos extendidos específicos del feature
 *
 * Regla de dependencias (FSD):
 *  ✅ Puede importar desde: @shared, @entities
 *  ❌ NO puede importar desde: otros features
 */

// Exports futuros:
// export { ProductTable } from './components/ProductTable/ProductTable'
// export { ProductForm } from './components/ProductForm/ProductForm'
// export { useProducts } from './hooks/useProducts'
// export { useProductsStore } from './store/productsStore'
