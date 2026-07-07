/**
 * @layer app/providers
 *
 * Agrega aquí todos los Context Providers globales de la app.
 * El orden importa: los providers internos deben ir dentro de los externos.
 *
 * Ejemplo de orden correcto:
 *   <QueryClientProvider>        ← datos del servidor
 *     <ThemeProvider>            ← UI theme
 *       <AuthProvider>           ← sesión de usuario
 *         {children}
 *       </AuthProvider>
 *     </ThemeProvider>
 *   </QueryClientProvider>
 *
 * Por ahora exportamos un AppProviders vacío que irá creciendo.
 */

import { type ReactNode } from 'react'

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  // TODO: Agregar BrowserRouter, ThemeProvider, AuthProvider, etc.
  return <>{children}</>
}
