'use client'

import { useState, useEffect } from 'react'
import { Save, Check } from 'lucide-react'

interface Settings {
  storeName: string; storeDescription: string; whatsappNumber: string
  nequiNumber: string; nequiName: string; address: string; termsText: string
}

export default function AdminConfiguracionPage() {
  const [settings, setSettings] = useState<Settings>({ storeName: '', storeDescription: '', whatsappNumber: '', nequiNumber: '', nequiName: '', address: '', termsText: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const getToken = () => localStorage.getItem('admin_token') || ''

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': getToken() },
        body: JSON.stringify(settings),
      })
      if (res.ok) {
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
      } else {
        alert('Error al guardar')
      }
    } catch { alert('Error de conexión') }
    finally { setSaving(false) }
  }

  if (loading) return <div className="text-center py-20 text-[#666]">Cargando...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-playfair)' }}>Configuración</h1>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-[#c5a55a] text-black text-sm font-medium rounded-lg hover:bg-[#b8972e] transition-colors disabled:opacity-50">
          {saved ? <><Check size={16} /> Guardado</> : <><Save size={16} /> {saving ? 'Guardando...' : 'Guardar cambios'}</>}
        </button>
      </div>

      <div className="space-y-6 max-w-2xl">
        {/* Store Info */}
        <div className="card-premium rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Datos de la Tienda</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-1">Nombre de la tienda</label>
              <input value={settings.storeName} onChange={e => setSettings({...settings, storeName: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" />
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-1">Descripcion</label>
              <textarea value={settings.storeDescription} onChange={e => setSettings({...settings, storeDescription: e.target.value})} rows={2} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a] resize-none" />
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-1">Direccion</label>
              <input value={settings.address} onChange={e => setSettings({...settings, address: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" />
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-1">Terminos y Condiciones</label>
              <textarea value={settings.termsText} onChange={e => setSettings({...settings, termsText: e.target.value})} rows={3} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a] resize-none" placeholder="Terminos de envio, devoluciones, etc." />
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="card-premium rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Datos de Pago</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-1">Número Nequi</label>
              <input value={settings.nequiNumber} onChange={e => setSettings({...settings, nequiNumber: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" placeholder="573XXXXXXXXX" />
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-1">Nombre en Nequi</label>
              <input value={settings.nequiName} onChange={e => setSettings({...settings, nequiName: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" />
            </div>
          </div>
        </div>

        {/* WhatsApp */}
        <div className="card-premium rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">WhatsApp</h2>
          <div>
            <label className="block text-sm text-[#a0a0a0] mb-1">Número WhatsApp del administrador</label>
            <input value={settings.whatsappNumber} onChange={e => setSettings({...settings, whatsappNumber: e.target.value})} className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg text-white focus:outline-none focus:border-[#c5a55a]" placeholder="573XXXXXXXXX" />
            <p className="text-[#666] text-xs mt-1">Aquí se enviarán los pedidos cuando el cliente haga clic en &ldquo;Enviar por WhatsApp&rdquo;</p>
          </div>
        </div>
      </div>
    </div>
  )
}