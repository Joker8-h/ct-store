'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, ChevronUp, MessageCircle } from 'lucide-react'
import { formatCurrency, getStatusColor, getStatusLabel, formatDate } from '@/lib/utils'

interface OrderItem { id: string; name: string; quantity: number; price: number; image: string }
interface Order { id: string; orderNumber: number; customerName: string; customerPhone: string; customerEmail?: string; customerAddress: string; customerBarrio?: string; customerCity: string; customerNotes?: string; items: OrderItem[]; total: number; status: string; adminNotes?: string; createdAt: string }

const statusFlow = ['pendiente', 'pagado', 'enviado', 'entregado']

export default function AdminPedidosPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('todos')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [adminNotes, setAdminNotes] = useState<Record<string, string>>({})

  const getToken = () => localStorage.getItem('admin_token') || ''

  const fetchOrders = async () => {
    try {
      const url = filter === 'todos' ? '/api/orders' : `/api/orders?status=${filter}`
      const res = await fetch(url, { headers: { 'x-admin-token': getToken() } })
      const data = await res.json()
      setOrders(data.orders || [])
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  useEffect(() => { setLoading(true); fetchOrders() }, [filter])

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': getToken() },
        body: JSON.stringify({ status: newStatus, adminNotes: adminNotes[orderId] || '' }),
      })
      fetchOrders()
    } catch { alert('Error al actualizar') }
  }

  const saveNotes = async (orderId: string) => {
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': getToken() },
        body: JSON.stringify({ adminNotes: adminNotes[orderId] || '' }),
      })
    } catch { alert('Error al guardar notas') }
  }

  const getNextStatus = (current: string) => {
    const idx = statusFlow.indexOf(current)
    return idx < statusFlow.length - 1 ? statusFlow[idx + 1] : null
  }

  const tabs = ['todos', 'pendiente', 'pagado', 'enviado', 'entregado', 'cancelado']

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Pedidos</h1>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setFilter(tab)} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filter === tab ? 'bg-[#c5a55a]/10 text-[#c5a55a] border border-[#c5a55a]/30' : 'bg-[#111111] text-[#666] border border-[#1a1a1a] hover:text-white'}`}>
            {tab === 'todos' ? 'Todos' : getStatusLabel(tab)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-20 text-[#666]">Cargando...</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20 bg-[#111111] border border-[#1a1a1a] rounded-xl text-[#666]">No hay pedidos con este filtro.</div>
      ) : (
        <div className="space-y-3">
          {orders.map(order => {
            const isExpanded = expandedId === order.id
            const nextStatus = getNextStatus(order.status)
            return (
              <div key={order.id} className="bg-[#111111] border border-[#1a1a1a] rounded-xl overflow-hidden">
                {/* Header */}
                <button onClick={() => { setExpandedId(isExpanded ? null : order.id); if (!adminNotes[order.id] && order.adminNotes) setAdminNotes(prev => ({...prev, [order.id]: order.adminNotes || ''})) }} className="w-full flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors text-left">
                  <div className="flex items-center gap-4">
                    <span className="text-[#666] text-sm">#{String(order.orderNumber).padStart(4, '0')}</span>
                    <span className="text-white font-medium">{order.customerName}</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-white font-medium">{formatCurrency(order.total)}</span>
                    <span className="text-[#666] text-xs">{formatDate(order.createdAt)}</span>
                    {isExpanded ? <ChevronUp size={16} className="text-[#666]" /> : <ChevronDown size={16} className="text-[#666]" />}
                  </div>
                </button>

                {/* Expanded Detail */}
                {isExpanded && (
                  <div className="px-6 pb-6 border-t border-[#1a1a1a] pt-4 space-y-4">
                    {/* Customer Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-4">
                        <h4 className="text-[#666] text-xs uppercase tracking-wider mb-2">Datos del cliente</h4>
                        <p className="text-white text-sm">{order.customerName}</p>
                        <p className="text-[#a0a0a0] text-sm">{order.customerPhone}</p>
                        {order.customerEmail && <p className="text-[#a0a0a0] text-sm">{order.customerEmail}</p>}
                        <p className="text-[#a0a0a0] text-sm mt-1">{order.customerAddress}, {order.customerBarrio || ''}, {order.customerCity}</p>
                        {order.customerNotes && <p className="text-[#c5a55a] text-xs mt-2 italic">&ldquo;{order.customerNotes}&rdquo;</p>}
                      </div>
                      <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-4">
                        <h4 className="text-[#666] text-xs uppercase tracking-wider mb-2">Productos</h4>
                        <div className="space-y-2">
                          {order.items.map(item => (
                            <div key={item.id} className="flex justify-between text-sm">
                              <span className="text-[#a0a0a0]">{item.name} x{item.quantity}</span>
                              <span className="text-white">{formatCurrency(item.price * item.quantity)}</span>
                            </div>
                          ))}
                          <div className="border-t border-[#1a1a1a] pt-2 mt-2">
                            <div className="flex justify-between font-bold">
                              <span className="text-white">Total</span>
                              <span className="text-[#c5a55a]">{formatCurrency(order.total)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Admin Notes */}
                    <div>
                      <label className="block text-sm text-[#a0a0a0] mb-1">Notas del admin</label>
                      <div className="flex gap-2">
                        <input
                          value={adminNotes[order.id] || ''}
                          onChange={e => setAdminNotes(prev => ({...prev, [order.id]: e.target.value}))}
                          placeholder="Notas internas..."
                          className="flex-1 px-4 py-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white text-sm focus:outline-none focus:border-[#c5a55a]"
                        />
                        <button onClick={() => saveNotes(order.id)} className="px-3 py-2 bg-[#1a1a1a] text-[#a0a0a0] rounded-lg hover:text-white text-sm">Guardar</button>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 flex-wrap">
                      {nextStatus && (
                        <button onClick={() => updateStatus(order.id, nextStatus)} className="px-4 py-2 bg-[#c5a55a] text-black text-sm font-medium rounded-lg hover:bg-[#b8972e] transition-colors">
                          Marcar como {getStatusLabel(nextStatus)}
                        </button>
                      )}
                      {order.status !== 'cancelado' && (
                        <button onClick={() => updateStatus(order.id, 'cancelado')} className="px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 text-sm font-medium rounded-lg hover:bg-red-500/30 transition-colors">
                          Cancelar pedido
                        </button>
                      )}
                      <a
                        href={`https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30 text-sm font-medium rounded-lg hover:bg-[#25D366]/30 transition-colors flex items-center gap-2"
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}