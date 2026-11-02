import { useState } from 'react'

type DialogState<T> = { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; item: T } | { mode: 'delete'; item: T }

export function useDialogState<T>() {
  const [state, setState] = useState<DialogState<T>>({ mode: 'closed' })

  return {
    state,
    isFormOpen: state.mode === 'create' || state.mode === 'edit',
    editing: state.mode === 'edit' ? state.item : undefined,
    deleting: state.mode === 'delete' ? state.item : undefined,
    openCreate: () => setState({ mode: 'create' }),
    openEdit: (item: T) => setState({ mode: 'edit', item }),
    openDelete: (item: T) => setState({ mode: 'delete', item }),
    close: () => setState({ mode: 'closed' }),
  }
}
