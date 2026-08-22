'use client'

import { Suspense, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/store/Header'
import Footer from '@/components/store/Footer'
import { generateWhatsAppLink } from '@/lib/whatsapp'
import { formatCurrency } from '@/lib/utils'
import { CheckCircle, MessageCircle, CreditCard, Copy } from 'lucide-react'

function PedidoConfirmadoContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')

  const [order, setOrder] = useState<Record<string, unknown> | null>(null)
  const [settings, setSettings] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!orderId) { setLoading(false); return }
    Promise.all([
      fetch(`/api/orders/${orderId}`).then((r) => r.json()),
      fetch('/api/settings').then((r) => r.json()),
    ])
      .then(([orderData, settingsData]) => { setOrder(orderData); setSettings(settingsData) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [orderId])

  const getWhatsAppLink = () => {
    if (!order || !settings.whatsappNumber) return '#'
    const items = (order.items as Array<Record<string, unknown>>)?.map((item) => ({
      name: item.name as string, quantity: item.quantity as number, price: item.price as number,
    })) || []
    return generateWhatsAppLink(settings.whatsappNumber, {
      orderNumber: order.orderNumber as number, customerName: order.customerName as string,
      customerPhone: order.customerPhone as string, customerAddress: order.customerAddress as string,
      customerBarrio: order.customerBarrio as string, customerCity: order.customerCity as string,
      items, total: order.total as number,
    })
  }

  const copyNequiNumber = () => {
    if (settings.nequiNumber) { navigator.clipboard.writeText(settings.nequiNumber); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  }

  if (loading) return (
    <>
      <Header />
      <main className="min-h-screen pt-28 pb-16 pb-mobile flex items-center justify-center">
        <div className="animate-pulse text-[#666]">Cargando...</div>
      </main>
      <Footer />
    </>
  )

  if (!order) return (
    <>
      <Header />
      <main className="min-h-screen pt-28 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Pedido no encontrado</h1>
          <Link href="/tienda" className="text-[#c5a55a] hover:underline">Volver a la tienda</Link>
        </div>
      </main>
      <Footer />
    </>
  )

  const items = (order.items as Array<Record<string, unknown>>) || []

  return (
    <>
      <Header />
      <main className="min-h-screen pt-28 pb-16 pb-mobile">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="text-green-400" size={40} />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
              ¡Pedido Confirmado!
            </h1>
            <p className="text-[#a0a0a0]">
              Tu pedido <span className="text-[#c5a55a] font-bold">#{String(order.orderNumber).padStart(4, '0')}</span> ha sido registrado.
            </p>
          </div>

          <div className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-6 mb-6">
            <h2 className="text-lg font-semibold text-white mb-4">Resumen del pedido</h2>
            <div className="space-y-3">
              {items.map((item: Record<string, unknown>, idx: number) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-[#a0a0a0]">{item.name as string} x{item.quantity as number}</span>
                  <span className="text-white">{formatCurrency((item.price as number) * (item.quantity as number))}</span>
                </div>
              ))}
              <div className="border-t border-[#1a1a1a] pt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span className="text-white">Total</span>
                  <span className="text-[#c5a55a]">{formatCurrency(order.total as number)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="text-[#c5a55a]" size={24} />
              <h2 className="text-lg font-semibold text-white">Paso para pagar por Nequi</h2>
            </div>
            <ol className="space-y-3 text-[#a0a0a0] text-sm">
              <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-[#c5a55a]/10 text-[#c5a55a] flex items-center justify-center text-xs font-bold shrink-0">1</span><span>Abre tu app <strong className="text-white">Nequi</strong></span></li>
              <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-[#c5a55a]/10 text-[#c5a55a] flex items-center justify-center text-xs font-bold shrink-0">2</span><span>Envía <strong className="text-[#c5a55a]">{formatCurrency(order.total as number)}</strong> a:</span></li>
            </ol>
            <div className="mt-3 flex items-center gap-3 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-3">
              <span className="text-white font-mono flex-1">{settings.nequiNumber || 'Configurar número'}</span>
              <button onClick={copyNequiNumber} className="p-2 text-[#c5a55a] hover:bg-[#c5a55a]/10 rounded-lg transition-colors">
                {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
              </button>
            </div>
            {settings.nequiName && <p className="text-[#666] text-xs mt-2">Nombre: {settings.nequiName}</p>}
            <p className="text-[#a0a0a0] text-sm mt-3">Concepto: <strong className="text-white">PEDIDO #{String(order.orderNumber).padStart(4, '0')}</strong></p>
          </div>

          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer"
            className="block w-full py-4 bg-[#25D366] text-white font-semibold text-lg rounded-lg text-center hover:bg-[#20bd5a] transition-all mb-4">
            <span className="flex items-center justify-center gap-3"><MessageCircle size={24} /> ENVIAR PEDIDO POR WHATSAPP</span>
          </a>
          <p className="text-[#666] text-xs text-center mb-8">Después de pagar por Nequi, envía el comprobante de pago en el chat de WhatsApp que se abrirá.</p>
          <div className="text-center"><Link href="/tienda" className="text-[#c5a55a] hover:underline">← Volver a la tienda</Link></div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default function PedidoConfirmadoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-[#666]">Cargando...</div>}>
      <PedidoConfirmadoContent />
    </Suspense>
  )
}