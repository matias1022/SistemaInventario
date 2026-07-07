/**
 * @layer app/router
 *
 * Definición centralizada de todas las rutas de la aplicación.
 * Usa React Router v6 con lazy loading por página para code splitting automático.
 *
 * Principio aplicado:
 *  - Open/Closed: agregar una ruta no modifica las existentes, solo se extiende.
 *  - Single Responsibility: este archivo es la única fuente de verdad del routing.
 */

import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Lazy loading por página → cada página es un chunk independiente en el bundle
const DashboardPage = lazy(() => import('@pages/DashboardPage'))
const InventoryPage = lazy(() => import('@pages/InventoryPage'))
const SalesPage = lazy(() => import('@pages/SalesPage'))
const ProductsPage = lazy(() => import('@pages/ProductsPage'))
const NotFoundPage = lazy(() => import('@pages/NotFoundPage'))

// Fallback mientras carga el chunk de la página
function PageLoader() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', height: '100vh' }}>
      <span>Cargando...</span>
    </div>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Redirigir raíz al dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Rutas principales */}
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/products" element={<ProductsPage />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
