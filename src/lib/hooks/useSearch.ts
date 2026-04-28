'use client'

import { useState, useEffect, useRef } from 'react'
import type { SearchResult } from '@/types/stock'

export function useSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    if (query.length < 1) {
      setResults([])
      setIsOpen(false)
      return
    }

    clearTimeout(timeoutRef.current)
    setIsLoading(true)

    timeoutRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        const data: SearchResult[] = await res.json()
        setResults(data)
        setIsOpen(data.length > 0)
      } catch {
        setResults([])
      } finally {
        setIsLoading(false)
      }
    }, 400)

    return () => clearTimeout(timeoutRef.current)
  }, [query])

  const clear = () => {
    setQuery('')
    setResults([])
    setIsOpen(false)
  }

  return { query, setQuery, results, isLoading, isOpen, setIsOpen, clear }
}
