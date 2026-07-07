/**
 * @root App
 *
 * Componente raíz de la aplicación.
 * Solo monta los providers y el router — no tiene lógica de negocio propia.
 *
 * La estructura es:
 *   AppProviders (context globales)
 *     └── AppRouter (rutas + páginas)
 */

import { AppProviders } from '@app/providers'
import { AppRouter } from '@app/router'

export default function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  )
}
