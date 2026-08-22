'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Package, ShoppingCart, DollarSign, Truck } from 'lucide-react'
import { formatCurrency, getStatusColor, getStatusLabel, formatDate } from '@/lib/utils'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, totalRevenue: 0, pendingOrders: 0 })
  const [recentOrders, setRecentOrders] = useState<Array<Record<string, unknown>>>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) return

    Promise.all([
      fetch('/api/products', { headers: { 'x-admin-token': token } }).then(r => r.json()),
      fetch('/api/orders', { headers: { 'x-admin-token': token } }).then(r => r.json()),
    ])
      .then(([prodData, orderData]) => {
        const orders = orderData.orders || []
        const paidOrders = orders.filter((o: Record<string, unknown>) => o.status === 'pagado' || o.status === 'enviado' || o.status === 'entregado')
        setStats({
          products: prodData.total || 0,
          orders: orderData.total || 0,
          totalRevenue: paidOrders.reduce((sum: number, o: Record<string, unknown>) => sum + (o.total as number), 0),
          pendingOrders: orders.filter((o: Record<string, unknown>) => o.status === 'pendiente').length,
        })
        setRecentOrders(orders.slice(0, 5))
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const statCards = [
    { label: 'Pedidos totales', value: stats.orders, icon: ShoppingCart, color: 'text-blue-400' },
    { label: 'Productos', value: stats.products, icon: Package, color: 'text-green-400' },
    { label: 'Ingresos', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'text-[#c5a55a]' },
    { label: 'Pendientes', value: stats.pendingOrders, icon: Truck, color: 'text-yellow-400' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card) => (
          <div key={card.label} className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[#666] text-sm">{card.label}</span>
              <card.icon className={card.color} size={20} />
            </div>
            <p className="text-2xl font-bold text-white">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3 mb-8">
        <Link
          href="/admin/productos"
          className="px-4 py-2 bg-[#c5a55a] text-black text-sm font-medium rounded-lg hover:bg-[#b8972e] transition-colors"
        >
          + Nuevo Producto
        </Link>
        <Link
          href="/admin/pedidos"
          className="px-4 py-2 border border-[#c5a55a] text-[#c5a55a] text-sm font-medium rounded-lg hover:bg-[#c5a55a]/10 transition-colors"
        >
          Ver Pedidos
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#1a1a1a]">
          <h2 className="font-semibold text-white">Últimos Pedidos</h2>
        </div>

        {loading ? (
          <div className="p-6 text-center text-[#666]">Cargando...</div>
        ) : recentOrders.length === 0 ? (
          <div className="p-6 text-center text-[#666]">No hay pedidos aún</div>
        ) : (
          <div className="divide-y divide-[#1a1a1a]">
            {recentOrders.map((order) => (
              <Link
                key={order.id as string}
                href="/admin/pedidos"
                className="flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors"
              >
                <div>
                  <p className="text-white text-sm font-medium">
                    #{String(order.orderNumber).padStart(4, '0')} — {order.customerName as string}
                  </p>
                  <p className="text-[#666] text-xs mt-0.5">{formatDate(order.createdAt as string)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white font-medium text-sm">{formatCurrency(order.total as number)}</span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(order.status as string)}`}>
                    {getStatusLabel(order.status as string)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}