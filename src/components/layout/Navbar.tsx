'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { TrendingUp, BookOpen, Star, Newspaper, Menu, X } from 'lucide-react'
import { clsx } from 'clsx'
import SearchBar from '@/components/search/SearchBar'

const NAV_LINKS = [
  { href: '/', label: 'Markets', icon: TrendingUp },
  { href: '/news', label: 'News', icon: Newspaper },
  { href: '/watchlist', label: 'Watchlist', icon: Star },
  { href: '/learn', label: 'Learn', icon: BookOpen },
]

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-accent-green/10 rounded-lg flex items-center justify-center">
              <TrendingUp size={18} className="text-accent-green" />
            </div>
            <span className="font-bold text-lg hidden sm:block">
              <span className="text-text-primary">Finance</span>
              <span className="text-accent-green">4</span>
              <span className="text-text-primary">Students</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  pathname === href
                    ? 'bg-accent-blue/10 text-accent-blue'
                    : 'text-text-muted hover:text-text-primary hover:bg-surface'
                )}
              >
                <Icon size={15} />
                {label}
              </Link>
            ))}
          </nav>

          {/* Search */}
          <div className="flex-1 max-w-sm hidden sm:block">
            <SearchBar />
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="md:hidden text-text-muted hover:text-text-primary"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile search */}
        <div className="sm:hidden pb-3">
          <SearchBar />
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface border-t border-border px-4 pb-4">
          {NAV_LINKS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={clsx(
                'flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-medium transition-colors',
                pathname === href
                  ? 'text-accent-blue'
                  : 'text-text-muted hover:text-text-primary'
              )}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
