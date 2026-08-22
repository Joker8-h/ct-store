'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/store/Header'
import Footer from '@/components/store/Footer'
import { useCart } from '@/hooks/useCart'
import { formatCurrency } from '@/lib/utils'
import { Smartphone, CreditCard, CheckCircle } from 'lucide-react'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotal, clearCart } = useCart()
  const total = getTotal()

  const [settings, setSettings] = useState({ nequiNumber: '', nequiName: '' })
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    customerAddress: '',
    customerBarrio: '',
    customerCity: '',
    customerNotes: '',
  })

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => setSettings(data))
      .catch(() => {})
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.customerName || !form.customerPhone || !form.customerAddress || !form.customerCity) {
      alert('Por favor completa los campos obligatorios')
      return
    }
    if (items.length === 0) {
      alert('Tu carrito está vacío')
      return
    }

    setLoading(true)
    try {
      const orderItems = items.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      }))

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: orderItems,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Error al crear pedido')
      }

      const order = await res.json()
      clearCart()
      router.push(`/pedido-confirmado?orderId=${order.id}`)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Error al crear el pedido')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-28 pb-16 pb-mobile flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">No hay productos en el carrito</h1>
            <button onClick={() => router.push('/tienda')} className="text-[#c5a55a] hover:underline">
              Ir a la tienda
            </button>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-28 pb-16 pb-mobile">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
            Checkout
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Form */}
              <div className="space-y-6">
                <div className="card-premium rounded-2xl p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Tus datos</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-[#a0a0a0] mb-1.5">Nombre completo *</label>
                      <input
                        name="customerName"
                        value={form.customerName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white placeholder-[#666] focus:outline-none focus:border-[#c5a55a]"
                        placeholder="Tu nombre completo"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#a0a0a0] mb-1.5">Teléfono *</label>
                      <input
                        name="customerPhone"
                        value={form.customerPhone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white placeholder-[#666] focus:outline-none focus:border-[#c5a55a]"
                        placeholder="Ej: 310 123 4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#a0a0a0] mb-1.5">Correo electrónico</label>
                      <input
                        name="customerEmail"
                        type="email"
                        value={form.customerEmail}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white placeholder-[#666] focus:outline-none focus:border-[#c5a55a]"
                        placeholder="correo@ejemplo.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#a0a0a0] mb-1.5">Dirección *</label>
                      <input
                        name="customerAddress"
                        value={form.customerAddress}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white placeholder-[#666] focus:outline-none focus:border-[#c5a55a]"
                        placeholder="Cra 10 #5-20"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-[#a0a0a0] mb-1.5">Barrio</label>
                        <input
                          name="customerBarrio"
                          value={form.customerBarrio}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white placeholder-[#666] focus:outline-none focus:border-[#c5a55a]"
                          placeholder="Centro"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#a0a0a0] mb-1.5">Ciudad *</label>
                        <input
                          name="customerCity"
                          value={form.customerCity}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white placeholder-[#666] focus:outline-none focus:border-[#c5a55a]"
                          placeholder="Bogotá"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-[#a0a0a0] mb-1.5">Notas adicionales</label>
                      <textarea
                        name="customerNotes"
                        value={form.customerNotes}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white placeholder-[#666] focus:outline-none focus:border-[#c5a55a] resize-none"
                        placeholder="Talla, color, instrucciones especiales..."
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Summary + Payment */}
              <div className="space-y-6">
                {/* Summary */}
                <div className="card-premium rounded-2xl p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Tu pedido</h2>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-[#a0a0a0]">
                          {item.name} x{item.quantity}
                        </span>
                        <span className="text-white">{formatCurrency(item.price * item.quantity)}</span>
                      </div>
                    ))}
                    <div className="border-t border-[#1a1a1a] pt-3 mt-3">
                      <div className="flex justify-between font-bold text-lg">
                        <span className="text-white">Total</span>
                        <span className="text-[#c5a55a]">{formatCurrency(total)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Nequi Payment */}
                <div className="card-premium rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#c5a55a]/10 rounded-lg flex items-center justify-center">
                      <CreditCard className="text-[#c5a55a]" size={20} />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-white">Pagar con Nequi</h2>
                      <p className="text-[#666] text-sm">Transferencia directa</p>
                    </div>
                  </div>

                  <div className="flex justify-center mb-4">
                    <img src="/images/payment-brand.svg" alt="C&T Store" className="h-16 w-auto opacity-80" />
                  </div>

                  <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <Smartphone className="text-[#c5a55a]" size={18} />
                      <div>
                        <p className="text-[#666] text-xs">Numero Nequi</p>
                        <p className="text-white font-medium">{settings.nequiNumber || 'Cargar desde admin'}</p>
                      </div>
                    </div>
                    {settings.nequiName && (
                      <div className="flex items-center gap-3">
                        <CheckCircle className="text-[#c5a55a]" size={18} />
                        <div>
                          <p className="text-[#666] text-xs">Nombre</p>
                          <p className="text-white font-medium">{settings.nequiName}</p>
                        </div>
                      </div>
                    )}
                    <div className="border-t border-[#1a1a1a] pt-3">
                      <p className="text-[#a0a0a0] text-sm">
                        Abre tu app Nequi y envia <span className="text-[#c5a55a] font-bold">{formatCurrency(total)}</span> al numero indicado.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-[#c5a55a] text-black font-semibold text-lg rounded-lg hover:bg-[#b8972e] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Procesando...' : 'CONFIRMAR PEDIDO'}
                </button>

                <p className="text-[#666] text-xs text-center">
                  Después de confirmar, se te redirigirá a WhatsApp para enviar tu pedido al administrador.
                </p>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}