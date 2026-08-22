'use client'

import Link from 'next/link'
import Header from '@/components/store/Header'
import Footer from '@/components/store/Footer'
import { useCart } from '@/hooks/useCart'
import { formatCurrency } from '@/lib/utils'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal } = useCart()
  const total = getTotal()

  return (
    <>
      <Header />
      <main className="min-h-screen pt-28 pb-16 pb-mobile">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
            Mi Carrito
          </h1>

          {items.length === 0 ? (
            <div className="text-center py-20 card-premium rounded-2xl">
              <ShoppingBag size={64} className="mx-auto mb-6 text-[#333]" />
              <h2 className="text-xl font-semibold text-white mb-4">Tu carrito esta vacio</h2>
              <p className="text-[#666] mb-8">Agrega productos para comenzar tu compra</p>
              <Link
                href="/tienda"
                className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-lg"
              >
                Ver Tienda <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 card-premium rounded-xl"
                  >
                    {/* Image */}
                    <div className="w-24 h-24 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-[#c5a55a]/30 text-2xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>CT</span>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <Link href={`/tienda/${item.slug}`} className="text-white font-medium hover:text-[#c5a55a] transition-colors truncate block">
                        {item.name}
                      </Link>
                      <p className="text-[#c5a55a] font-bold mt-1">{formatCurrency(item.price)}</p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-[#1a1a1a] rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 text-[#a0a0a0] hover:text-white transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-4 py-2 text-white text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 text-[#a0a0a0] hover:text-white transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="text-white font-medium">{formatCurrency(item.price * item.quantity)}</span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-[#666] hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="card-premium rounded-2xl p-6 sticky top-28">
                  <h2 className="text-xl font-semibold text-white mb-6">Resumen</h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-[#a0a0a0]">
                      <span>Subtotal ({items.length} productos)</span>
                      <span>{formatCurrency(total)}</span>
                    </div>
                    <div className="flex justify-between text-[#a0a0a0]">
                      <span>Envío</span>
                      <span className="text-green-400">Calculado en checkout</span>
                    </div>
                    <div className="border-t border-[#1a1a1a] pt-3">
                      <div className="flex justify-between text-white font-bold text-lg">
                        <span>Total</span>
                        <span className="text-[#c5a55a]">{formatCurrency(total)}</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/checkout"
                    className="block w-full py-4 bg-[#c5a55a] text-black font-semibold text-center rounded-lg hover:bg-[#b8972e] transition-all"
                  >
                    IR A PAGAR
                  </Link>

                  <Link
                    href="/tienda"
                    className="block w-full py-3 text-[#c5a55a] text-center text-sm hover:underline mt-4"
                  >
                    Seguir comprando
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}