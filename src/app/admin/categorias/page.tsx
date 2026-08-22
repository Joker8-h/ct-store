'use client'

import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'

interface Category { id: string; name: string; slug: string; description?: string; image?: string; order: number; _count?: { products: number } }

export default function AdminCategoriasPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Category | null>(null)
  const [form, setForm] = useState({ name: '', description: '', image: '', order: '0' })

  const getToken = () => localStorage.getItem('admin_token') || ''

  const fetchData = async () => {
    try {
      const res = await fetch('/api/categories')
      setCategories(await res.json())
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [])

  const openNew = () => { setEditing(null); setForm({ name: '', description: '', image: '', order: '0' }); setShowModal(true) }
  const openEdit = (c: Category) => { setEditing(c); setForm({ name: c.name, description: c.description || '', image: c.image || '', order: String(c.order) }); setShowModal(true) }

  const handleSave = async () => {
    if (!form.name) return alert('El nombre es requerido')
    const token = getToken()
    const body = { ...form, order: parseInt(form.order) || 0 }
    try {
      const url = editing ? `/api/categories/${editing.id}` : '/api/categories'
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', 'x-admin-token': token }, body: JSON.stringify(body) })
      if (res.ok) { setShowModal(false); fetchData() }
      else { const err = await res.json(); alert(err.error || 'Error') }
    } catch { alert('Error de conexión') }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar esta categoría?')) return
    try {
      const res = await fetch(`/api/categories/${id}`, { method: 'DELETE', headers: { 'x-admin-token': getToken() } })
      const data = await res.json()
      if (!res.ok) alert(data.error || 'Error')
      else fetchData()
    } catch { alert('Error al eliminar') }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-playfair)' }}>Categorías</h1>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-[#c5a55a] text-black text-sm font-medium rounded-lg hover:bg-[#b8972e] transition-colors">
          <Plus size={16} /> Nueva Categoría
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[#666]">Cargando...</div>
      ) : (
        <div className="bg-[#111111] border border-[#1a1a1a] rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1a1a1a]">
                <th className="text-left px-4 py-3 text-[#666] font-medium">Nombre</th>
                <th className="text-left px-4 py-3 text-[#666] font-medium">Slug</th>
                <th className="text-left px-4 py-3 text-[#666] font-medium">Descripción</th>
                <th className="text-left px-4 py-3 text-[#666] font-medium"># Productos</th>
                <th className="text-right px-4 py-3 text-[#666] font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1a1a1a]">
              {categories.map(c => (
                <tr key={c.id} className="hover:bg-white/5">
                  <td className="px-4 py-3 text-white font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-[#666]">{c.slug}</td>
                  <td className="px-4 py-3 text-[#a0a0a0] max-w-xs truncate">{c.description || '-'}</td>
                  <td className="px-4 py-3 text-[#a0a0a0]">{c._count?.products || 0}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(c)} className="p-2 text-[#666] hover:text-[#c5a55a] hover:bg-[#c5a55a]/10 rounded-lg transition-colors"><Pencil size={14} /></button>
                      <button onClick={() => handleDelete(c.id)} className="p-2 text-[#666] hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {categories.length === 0 && <div className="p-8 text-center text-[#666]">No hay categorías.</div>}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="w-full max-w-md bg-[#111111] border border-[#1a1a1a] rounded-xl shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#1a1a1a]">
              <h2 className="text-lg font-semibold text-white">{editing ? 'Editar Categoría' : 'Nueva Categoría'}</h2>
              <button onClick={() => setShowModal(false)} className="p-1 text-[#666] hover:text-white"><X size={20} /></button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-1">Nombre *</label>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-1">Descripción</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={2} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a] resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">URL imagen</label>
                  <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Orden</label>
                  <input type="number" value={form.order} onChange={e => setForm({...form, order: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" />
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-[#1a1a1a] flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-[#a0a0a0] hover:text-white text-sm">Cancelar</button>
              <button onClick={handleSave} className="px-6 py-2 bg-[#c5a55a] text-black font-medium rounded-lg hover:bg-[#b8972e] text-sm">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}