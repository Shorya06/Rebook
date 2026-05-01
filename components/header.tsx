'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, Search, LogOut, LayoutDashboard, BookMarked, Plus } from 'lucide-react'
import { useState, useEffect } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { logout } from '@/app/actions/auth'

interface HeaderProps {
  user?: { id: string; name: string; email: string } | null
}

export function Header({ user }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-2xl shadow-sm shadow-black/5 border-b border-border/60'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #8b6914 0%, #d4a853 50%, #f5e6c8 100%)',
                boxShadow: '0 4px 15px rgba(212,168,83,0.4)',
              }}
            >
              <BookMarked className="w-4 h-4 text-white" />
            </div>
            <span
              className="font-serif font-black text-xl"
              style={{ letterSpacing: '-0.02em' }}
            >
              <span className="gold-text">Re</span>
              <span className="text-foreground">book</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: '/browse', label: 'Browse' },
              { href: '/sell', label: 'Sell' },
              { href: '/donate', label: 'Donate' },
              { href: '/exchange', label: 'Exchange' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="relative px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors duration-200 rounded-lg hover:bg-secondary/60 group"
              >
                {label}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-4 transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/browse"
              className="hidden sm:flex items-center justify-center p-2 rounded-xl hover:bg-secondary/70 transition-colors text-foreground/60 hover:text-foreground"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </Link>

            {user ? (
              <>
                <Button
                  asChild
                  size="sm"
                  className="hidden sm:flex items-center gap-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-semibold text-xs h-9 px-3 transition-all duration-200"
                >
                  <Link href="/add-book">
                    <Plus className="w-3.5 h-3.5" />
                    List Book
                  </Link>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-9 w-9 rounded-xl p-0">
                      <Avatar className="h-9 w-9 transition-transform hover:scale-105">
                        <AvatarFallback
                          className="text-sm font-bold"
                          style={{
                            background: 'linear-gradient(135deg, #8b6914, #d4a853)',
                            color: 'white',
                          }}
                        >
                          {user.name?.charAt(0)?.toUpperCase() ?? 'U'}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-serif font-bold leading-none">
                          {user.name}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild className="cursor-pointer">
                      <Link href="/dashboard">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer p-0 text-destructive focus:text-destructive">
                      <form action={logout} className="w-full">
                        <button
                          type="submit"
                          className="flex w-full items-center px-2 py-1.5 text-sm text-destructive hover:text-destructive"
                        >
                          <LogOut className="mr-2 h-4 w-4" />
                          Log out
                        </button>
                      </form>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button
                asChild
                size="sm"
                className="hidden sm:flex rounded-xl px-5 h-9 font-semibold text-sm transition-all duration-300 hover:scale-[1.03]"
                style={{
                  background: 'linear-gradient(135deg, #8b6914 0%, #d4a853 100%)',
                  color: 'white',
                  boxShadow: '0 2px 12px rgba(139,105,20,0.35)',
                }}
              >
                <Link href="/login">Sign In</Link>
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-secondary/70 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-1 animate-in slide-in-from-top-2 border-t border-border/40 pt-3 mt-1">
            {[
              { href: '/browse', label: 'Browse Books' },
              { href: '/sell', label: 'Sell' },
              { href: '/donate', label: 'Donate' },
              { href: '/exchange', label: 'Exchange' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="block px-4 py-2.5 text-foreground/80 hover:text-foreground hover:bg-secondary/60 rounded-xl font-medium text-sm transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </Link>
            ))}

            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="block px-4 py-2.5 text-foreground/80 hover:bg-secondary/60 rounded-xl font-medium text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  href="/add-book"
                  className="block px-4 py-2.5 text-primary hover:bg-primary/10 rounded-xl font-medium text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  + List a Book
                </Link>
                <form action={logout}>
                  <button
                    type="submit"
                    className="w-full text-left px-4 py-2.5 text-destructive hover:bg-destructive/5 rounded-xl font-medium text-sm"
                  >
                    Log Out
                  </button>
                </form>
              </>
            ) : (
              <Button asChild className="w-full rounded-xl mt-2 h-11" style={{ background: 'linear-gradient(135deg, #8b6914 0%, #d4a853 100%)', color: 'white' }}>
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>Sign In</Link>
              </Button>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
