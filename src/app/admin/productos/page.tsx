'use client'

import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import Badge from '@/components/ui/Badge'

interface Product {
  id: string; name: string; slug: string; description: string; price: number
  originalPrice?: number | null; image: string; categoryId: string
  category?: { id: string; name: string }; tags?: string | null
  stock: number; featured: boolean; active: boolean
}

interface Category { id: string; name: string; slug: string }

const emptyProduct = { name: '', description: '', price: '', originalPrice: '', categoryId: '', tags: [] as string[], stock: '', featured: false, active: true, image: '' }

export default function AdminProductosPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState(emptyProduct)

  const getToken = () => localStorage.getItem('admin_token') || ''

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        fetch('/api/products', { headers: { 'x-admin-token': getToken() } }),
        fetch('/api/categories'),
      ])
      const prodData = await prodRes.json()
      const catData = await catRes.json()
      setProducts(prodData.products || [])
      setCategories(catData || [])
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [])

  const openNew = () => { setEditing(null); setForm(emptyProduct); setShowModal(true) }
  const openEdit = (p: Product) => {
    setEditing(p)
    setForm({
      name: p.name, description: p.description, price: String(p.price),
      originalPrice: p.originalPrice ? String(p.originalPrice) : '',
      categoryId: p.categoryId, tags: p.tags ? JSON.parse(p.tags) : [],
      stock: String(p.stock), featured: p.featured, active: p.active, image: p.image || '',
    })
    setShowModal(true)
  }

  const handleTagToggle = (tag: string) => {
    setForm(f => ({
      ...f,
      tags: f.tags.includes(tag) ? f.tags.filter(t => t !== tag) : [...f.tags, tag]
    }))
  }

  const handleSave = async () => {
    const token = getToken()
    const body = {
      ...form,
      price: parseInt(form.price as string) || 0,
      originalPrice: form.originalPrice ? parseInt(form.originalPrice as string) : null,
      stock: parseInt(form.stock as string) || 0,
    }
    try {
      const url = editing ? `/api/products/${editing.id}` : '/api/products'
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'x-admin-token': token }, body: JSON.stringify(body) })
      if (res.ok) { setShowModal(false); fetchData() }
      else { alert('Error al guardar') }
    } catch { alert('Error de conexión') }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar este producto?')) return
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE', headers: { 'x-admin-token': getToken() } })
      fetchData()
    } catch { alert('Error al eliminar') }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-playfair)' }}>Productos</h1>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-[#c5a55a] text-black text-sm font-medium rounded-lg hover:bg-[#b8972e] transition-colors">
          <Plus size={16} /> Nuevo Producto
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[#666]">Cargando...</div>
      ) : (
        <div className="bg-[#111111] border border-[#1a1a1a] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1a1a1a]">
                  <th className="text-left px-4 py-3 text-[#666] font-medium">Producto</th>
                  <th className="text-left px-4 py-3 text-[#666] font-medium">Precio</th>
                  <th className="text-left px-4 py-3 text-[#666] font-medium">Stock</th>
                  <th className="text-left px-4 py-3 text-[#666] font-medium">Categoría</th>
                  <th className="text-left px-4 py-3 text-[#666] font-medium">Tags</th>
                  <th className="text-right px-4 py-3 text-[#666] font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1a1a]">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-white/5">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center text-[#c5a55a]/30 text-xs font-bold">CT</div>
                        <span className="text-white">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-white">{formatCurrency(p.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`${p.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>{p.stock}</span>
                    </td>
                    <td className="px-4 py-3 text-[#a0a0a0]">{p.category?.name || '-'}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {p.tags && JSON.parse(p.tags).map((t: string) => (
                          <Badge key={t} variant={t === 'NUEVO' ? 'nuevo' : t === 'OFERTA' ? 'oferta' : 'default'}>{t}</Badge>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(p)} className="p-2 text-[#666] hover:text-[#c5a55a] hover:bg-[#c5a55a]/10 rounded-lg transition-colors"><Pencil size={14} /></button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 text-[#666] hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {products.length === 0 && <div className="p-8 text-center text-[#666]">No hay productos. Crea uno nuevo.</div>}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="w-full max-w-lg bg-[#111111] border border-[#1a1a1a] rounded-xl shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#1a1a1a]">
              <h2 className="text-lg font-semibold text-white">{editing ? 'Editar Producto' : 'Nuevo Producto'}</h2>
              <button onClick={() => setShowModal(false)} className="p-1 text-[#666] hover:text-white"><X size={20} /></button>
            </div>
            <div className="px-6 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-1">Nombre *</label>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-1">Descripción *</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a] resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Precio (COP) *</label>
                  <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Precio anterior</label>
                  <input type="number" value={form.originalPrice} onChange={e => setForm({...form, originalPrice: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Categoría *</label>
                  <select value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]">
                    <option value="">Seleccionar...</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Stock</label>
                  <input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-1">URL de imagen</label>
                <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Tags</label>
                <div className="flex gap-2">
                  {['NUEVO', 'OFERTA', 'BESTSELLER'].map(tag => (
                    <button key={tag} onClick={() => handleTagToggle(tag)} className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${form.tags.includes(tag) ? 'bg-[#c5a55a]/20 text-[#c5a55a] border-[#c5a55a]/30' : 'bg-[#0a0a0a] text-[#666] border-[#1a1a1a]'}`}>
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-sm text-[#a0a0a0]">
                  <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} className="rounded border-[#1a1a1a] bg-[#0a0a0a] text-[#c5a55a] focus:ring-[#c5a55a]" />
                  Destacado
                </label>
                <label className="flex items-center gap-2 text-sm text-[#a0a0a0]">
                  <input type="checkbox" checked={form.active} onChange={e => setForm({...form, active: e.target.checked})} className="rounded border-[#1a1a1a] bg-[#0a0a0a] text-[#c5a55a] focus:ring-[#c5a55a]" />
                  Activo
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-[#1a1a1a] flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-[#a0a0a0] hover:text-white transition-colors text-sm">Cancelar</button>
              <button onClick={handleSave} className="px-6 py-2 bg-[#c5a55a] text-black font-medium rounded-lg hover:bg-[#b8972e] transition-colors text-sm">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}