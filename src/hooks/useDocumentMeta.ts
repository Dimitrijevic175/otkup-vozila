import { useEffect } from 'react'

/** Keeps the tab title and description in the visitor's language. */
export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
