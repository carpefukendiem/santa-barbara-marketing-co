'use client'

import { useEffect } from 'react'

export function SpanishLang() {
  useEffect(() => {
    const previous = document.documentElement.lang
    document.documentElement.lang = 'es'
    return () => {
      document.documentElement.lang = previous || 'en'
    }
  }, [])

  return null
}
