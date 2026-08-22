'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

function InstagramIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
}

function FacebookIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
}

function TiktokIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
}

function WhatsappIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
}

function formatWhatsApp(number: string) {
  if (!number) return ''
  const clean = number.replace(/\D/g, '')
  if (clean.length >= 10) return `+${clean.slice(0, 2)} ${clean.slice(2, 5)} ${clean.slice(5, 8)} ${clean.slice(8)}`
  return number
}

export default function Footer() {
  const [whatsappNumber, setWhatsappNumber] = useState('')

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => { if (data.whatsappNumber) setWhatsappNumber(data.whatsappNumber) })
      .catch(() => {})
  }, [])

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-block mb-6">
              <img src="/images/logo/ct-logo.png" alt="C&T Store" className="h-16 w-auto" />
            </Link>
            <p className="text-[#666] text-sm leading-relaxed mb-6">
              Estilo, calidad y actitud en cada prenda. Disenos exclusivos para hombres que marcan la diferencia.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#111111] border border-[#1a1a1a] flex items-center justify-center text-[#666] hover:text-[#c5a55a] hover:border-[#c5a55a]/30 transition-all"><InstagramIcon /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#111111] border border-[#1a1a1a] flex items-center justify-center text-[#666] hover:text-[#c5a55a] hover:border-[#c5a55a]/30 transition-all"><FacebookIcon /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#111111] border border-[#1a1a1a] flex items-center justify-center text-[#666] hover:text-[#c5a55a] hover:border-[#c5a55a]/30 transition-all"><TiktokIcon /></a>
              {whatsappNumber && (
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#111111] border border-[#1a1a1a] flex items-center justify-center text-[#666] hover:text-[#c5a55a] hover:border-[#c5a55a]/30 transition-all"><WhatsappIcon /></a>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Tienda</h3>
            <ul className="space-y-3">
              {[
                { name: 'Todos los productos', href: '/tienda' },
                { name: 'Gorras', href: '/tienda?category=gorras' },
                { name: 'Ropa', href: '/tienda?category=ropa' },
                { name: 'Nuevos lanzamientos', href: '/tienda?category=nuevos' },
                { name: 'Ofertas', href: '/tienda?category=ofertas' },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[#666] hover:text-[#c5a55a] text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Ayuda</h3>
            <ul className="space-y-3">
              {[
                'Envios y entregas',
                'Cambios y devoluciones',
                'Terminos y condiciones',
                'Politica de privacidad',
                'Preguntas frecuentes',
              ].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-[#666] hover:text-[#c5a55a] text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Contacto</h3>
            <div className="space-y-4">
              {whatsappNumber && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111111] border border-[#1a1a1a] flex items-center justify-center shrink-0">
                    <WhatsappIcon />
                  </div>
                  <div>
                    <p className="text-[#666] text-sm">WhatsApp</p>
                    <p className="text-white text-sm">{formatWhatsApp(whatsappNumber)}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#111111] border border-[#1a1a1a] flex items-center justify-center shrink-0 text-[#c5a55a]">
                  <InstagramIcon />
                </div>
                <div>
                  <p className="text-[#666] text-sm">Instagram</p>
                  <p className="text-white text-sm">@ct.store.oficial</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-[#111111] border border-[#1a1a1a] rounded-xl">
              <p className="text-[#c5a55a] text-sm font-medium mb-1">Suscribete</p>
              <p className="text-[#666] text-xs mb-3">Recibe ofertas exclusivas</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Tu correo"
                  className="flex-1 px-3 py-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-l-lg text-white text-sm placeholder-[#666] focus:outline-none focus:border-[#c5a55a]"
                />
                <button className="px-4 py-2 bg-[#c5a55a] text-black rounded-r-lg text-sm font-medium hover:bg-[#b8972e] transition-colors">
                  Enviar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#1a1a1a]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#666] text-sm">
              &copy; 2026 C&T STORE. Todos los derechos reservados.
            </p>
            <p className="text-[#666] text-sm">
              Disenado con estilo, hecho para destacar.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
