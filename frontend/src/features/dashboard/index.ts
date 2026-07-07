/**
 * @feature dashboard
 *
 * Feature de Dashboard — métricas, KPIs y gráficos del negocio.
 *
 * Estructura interna:
 *  ├── components/   → KPICard, SalesChart, TopProductsChart, LowStockAlert
 *  ├── hooks/        → useDashboardStats, useRecentActivity
 *  ├── services/     → dashboardService (endpoints de estadísticas)
 *  └── types/        → DashboardStats, ChartDataPoint, KPIData
 *
 * Regla de dependencias (FSD):
 *  ✅ Puede importar desde: @shared, @entities
 *  ❌ NO puede importar desde: otros features
 *
 * Este feature es de solo lectura — no mutate datos, solo los visualiza.
 */

// Exports futuros:
// export { KPICard } from './components/KPICard/KPICard'
// export { SalesChart } from './components/SalesChart/SalesChart'
// export { useDashboardStats } from './hooks/useDashboardStats'
