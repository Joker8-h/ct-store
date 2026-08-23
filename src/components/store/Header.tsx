'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart, Menu, X } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useRouter } from 'next/navigation'
import { ProductType } from '@/types'

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/tienda', label: 'Tienda' },
  { href: '/tienda?category=nuevos', label: 'Nuevos' },
  { href: '/tienda?category=gorras', label: 'Gorras' },
  { href: '/tienda?category=ropa', label: 'Ropa' },
  { href: '/tienda?category=ofertas', label: 'Ofertas' },
]

function formatPrice(price: number) {
  return '$' + price.toLocaleString('es-CO')
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<ProductType[]>([])
  const [searchLoading, setSearchLoading] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const itemCount = useCart((s) => s.getItemCount())
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus()
    }
  }, [searchOpen])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (searchQuery.trim().length < 2) {
      setSearchResults([])
      setSearchLoading(false)
      return
    }
    setSearchLoading(true)
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(searchQuery.trim())}`)
        const data = await res.json()
        setSearchResults(data.products || [])
      } catch {
        setSearchResults([])
      } finally {
        setSearchLoading(false)
      }
    }, 300)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [searchQuery])

  const handleViewAll = () => {
    if (searchQuery.trim()) {
      router.push(`/tienda?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const handleSelectProduct = (slug: string) => {
    setSearchOpen(false)
    setSearchQuery('')
    router.push(`/tienda/${slug}`)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-[#1a1a1a]/50 py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img 
              src="/images/logo/ct-logo.png" 
              alt="C&T Store" 
              className={`transition-all duration-500 ${scrolled ? 'h-10' : 'h-12'} group-hover:scale-105`} 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-[#808080] hover:text-[#c5a55a] transition-all duration-300 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-transparent via-[#c5a55a] to-transparent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setSearchOpen(true)}
              className="p-2.5 text-[#808080] hover:text-[#c5a55a] transition-colors rounded-full hover:bg-[#c5a55a]/10"
            >
              <Search size={18} />
            </button>
            <Link 
              href="/carrito" 
              className="relative p-2.5 text-[#808080] hover:text-[#c5a55a] transition-colors rounded-full hover:bg-[#c5a55a]/10"
            >
              <ShoppingCart size={18} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[#c5a55a] text-black text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              className="lg:hidden p-2.5 text-[#808080] hover:text-[#c5a55a] transition-colors rounded-full hover:bg-[#c5a55a]/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#0a0a0a]/98 backdrop-blur-xl border-t border-[#1a1a1a]">
          <nav className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-[#808080] hover:text-[#c5a55a] hover:bg-[#c5a55a]/5 rounded-xl transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Search Modal with Live Results */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 sm:pt-24 px-4" onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]) }}>
          <div className="absolute inset-0 bg-[#0a0a0a]/80 backdrop-blur-sm" />
          <div className="relative w-full max-w-xl shadow-2xl animate-fade-in-down" onClick={(e) => e.stopPropagation()}>
            {/* Search Input */}
            <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-2 flex items-center gap-2">
              <Search size={20} className="text-[#c5a55a] ml-3 shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar productos..."
                className="flex-1 bg-transparent text-white placeholder-[#666] py-3 px-2 outline-none text-base"
              />
              <button 
                type="button" 
                onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]) }}
                className="p-2 text-[#666] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Live Results Dropdown */}
            {searchQuery.trim().length >= 2 && (
              <div className="mt-2 bg-[#111111] border border-[#2a2a2a] rounded-2xl overflow-hidden max-h-[60vh] overflow-y-auto">
                {searchLoading ? (
                  <div className="p-6 text-center">
                    <div className="w-6 h-6 border-2 border-[#c5a55a]/30 border-t-[#c5a55a] rounded-full animate-spin mx-auto" />
                  </div>
                ) : searchResults.length > 0 ? (
                  <>
                    {searchResults.slice(0, 6).map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleSelectProduct(product.slug)}
                        className="w-full flex items-center gap-4 p-3 hover:bg-[#1a1a1a] transition-colors border-b border-[#1a1a1a] last:border-0"
                      >
                        <img
                          src={product.image || '/images/products/placeholder.svg'}
                          alt={product.name}
                          className="w-14 h-14 rounded-xl object-cover bg-[#1a1a1a] shrink-0"
                        />
                        <div className="flex-1 text-left min-w-0">
                          <p className="text-white text-sm font-medium truncate">{product.name}</p>
                          <p className="text-[#c5a55a] text-sm font-semibold mt-0.5">{formatPrice(product.price)}</p>
                        </div>
                      </button>
                    ))}
                    {searchResults.length > 6 && (
                      <button
                        onClick={handleViewAll}
                        className="w-full p-3 text-center text-[#c5a55a] text-sm hover:bg-[#1a1a1a] transition-colors"
                      >
                        Ver todos los {searchResults.length} resultados
                      </button>
                    )}
                  </>
                ) : (
                  <div className="p-6 text-center">
                    <p className="text-[#666] text-sm">No se encontraron productos</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}