/**
 * @root main.tsx
 *
 * Entry point de la aplicación React.
 * Importa los estilos globales y monta la app en el DOM.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Estilos globales con design tokens
import '@app/styles/globals.css'

import App from './App'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error(
    '[main.tsx] No se encontró el elemento #root en el DOM. Verificá index.html.',
  )
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
