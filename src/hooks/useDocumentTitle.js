import { useEffect } from 'react'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Selva Mobile` : 'Selva Mobile Sales & Service'
  }, [title])
}
