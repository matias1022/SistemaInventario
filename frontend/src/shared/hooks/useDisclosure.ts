/**
 * @hook useDisclosure
 *
 * Maneja el estado abierto/cerrado de modales, drawers y dropdowns.
 * Evita repetir la misma lógica de boolean toggle en cada componente.
 *
 * @example
 * const { isOpen, open, close, toggle } = useDisclosure()
 * <Button onClick={open}>Abrir modal</Button>
 * <Modal isOpen={isOpen} onClose={close} />
 */

import { useState, useCallback } from 'react'

interface UseDisclosureReturn {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
}

export function useDisclosure(initialState = false): UseDisclosureReturn {
  const [isOpen, setIsOpen] = useState(initialState)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((prev) => !prev), [])

  return { isOpen, open, close, toggle }
}
