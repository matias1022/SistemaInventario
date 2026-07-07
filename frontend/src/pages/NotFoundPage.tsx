/**
 * @page NotFoundPage
 *
 * Página 404 — mostrada cuando la ruta no existe.
 */

import { Link } from 'react-router-dom'
import { ROUTES } from '@shared/constants'

export default function NotFoundPage() {
  return (
    <main style={{ display: 'grid', placeItems: 'center', height: '100vh', gap: '1rem' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '4rem', fontWeight: 700 }}>404</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Página no encontrada</p>
        <Link to={ROUTES.DASHBOARD} style={{ marginTop: '1rem', display: 'inline-block' }}>
          Volver al Dashboard →
        </Link>
      </div>
    </main>
  )
}
