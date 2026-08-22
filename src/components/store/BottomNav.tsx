'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, ShoppingBag, Sparkles, ShoppingCart, Tag } from 'lucide-react'
import { useCart } from '@/hooks/useCart'

const navItems = [
  { href: '/', label: 'Inicio', icon: Home },
  { href: '/tienda', label: 'Tienda', icon: ShoppingBag },
  { href: '/tienda?category=nuevos', label: 'Nuevos', icon: Sparkles },
  { href: '/tienda?category=ofertas', label: 'Ofertas', icon: Tag },
  { href: '/carrito', label: 'Carrito', icon: ShoppingCart },
]

export default function BottomNav() {
  const pathname = usePathname()
  const itemCount = useCart((s) => s.getItemCount())

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-[#1a1a1a] safe-area-pb">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href === '/tienda' && pathname.startsWith('/tienda')) ||
            (item.href === '/carrito' && pathname === '/carrito')
          const Icon = item.icon
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-colors ${
                isActive ? 'text-[#c5a55a]' : 'text-[#666] hover:text-[#a0a0a0]'
              }`}
            >
              <div className="relative">
                <Icon size={20} />
                {item.label === 'Carrito' && itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-[#c5a55a] text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
