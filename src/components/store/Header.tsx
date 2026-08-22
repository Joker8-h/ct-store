'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart, Menu, X } from 'lucide-react'
import { useCart } from '@/hooks/useCart'

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/tienda', label: 'Tienda' },
  { href: '/tienda?category=nuevos', label: 'Nuevos' },
  { href: '/tienda?category=gorras', label: 'Gorras' },
  { href: '/tienda?category=ropa', label: 'Ropa' },
  { href: '/tienda?category=ofertas', label: 'Ofertas' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const itemCount = useCart((s) => s.getItemCount())

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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
            <button className="p-2.5 text-[#808080] hover:text-[#c5a55a] transition-colors rounded-full hover:bg-[#c5a55a]/10">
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
    </header>
  )
}