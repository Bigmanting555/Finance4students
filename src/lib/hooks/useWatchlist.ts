'use client'

import { useState, useEffect, useCallback } from 'react'
import type { WatchlistItem } from '@/types/watchlist'

const STORAGE_KEY = 'f4s_watchlist'

function loadWatchlist(): WatchlistItem[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

function saveWatchlist(items: WatchlistItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  window.dispatchEvent(new Event('watchlist-updated'))
}

export function useWatchlist() {
  const [items, setItems] = useState<WatchlistItem[]>([])

  useEffect(() => {
    setItems(loadWatchlist())
    const handler = () => setItems(loadWatchlist())
    window.addEventListener('watchlist-updated', handler)
    return () => window.removeEventListener('watchlist-updated', handler)
  }, [])

  const add = useCallback((symbol: string, name: string) => {
    setItems(prev => {
      if (prev.some(i => i.symbol === symbol)) return prev
      const next = [...prev, { symbol, name, addedAt: Date.now() }]
      saveWatchlist(next)
      return next
    })
  }, [])

  const remove = useCallback((symbol: string) => {
    setItems(prev => {
      const next = prev.filter(i => i.symbol !== symbol)
      saveWatchlist(next)
      return next
    })
  }, [])

  const has = useCallback((symbol: string) => items.some(i => i.symbol === symbol), [items])

  return { items, add, remove, has }
}
