import { useEffect } from 'react'

const SITE = 'Ho Zong Chun — Frontend Developer'

export function useDocumentTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} · ${SITE}` : SITE
  }, [page])
}
