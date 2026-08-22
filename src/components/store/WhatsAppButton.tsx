'use client'

import { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.whatsappNumber) setPhoneNumber(data.whatsappNumber.replace(/[^0-9]/g, ''))
      })
      .catch(() => {
        setPhoneNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573001234567')
      })
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  const handleClick = () => {
    const phone = phoneNumber || '573001234567'
    const message = encodeURIComponent('Hola C&T STORE, me gustaria informacion sobre sus productos.')
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank')
  }

  return (
    <div className="fixed bottom-20 right-4 z-40 lg:bottom-8 lg:right-8">
      {showTooltip && (
        <div className="absolute bottom-full right-0 mb-3 px-4 py-2 bg-[#111111] border border-[#1a1a1a] rounded-xl shadow-xl whitespace-nowrap animate-fade-in-up">
          <p className="text-white text-sm font-medium">¿Necesitas ayuda?</p>
          <p className="text-[#666] text-xs">Chatea con nosotros</p>
          <div className="absolute bottom-0 right-6 translate-y-1/2 rotate-45 w-2 h-2 bg-[#111111] border-r border-b border-[#1a1a1a]" />
        </div>
      )}
      <button
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative w-14 h-14 bg-[#c5a55a] text-black rounded-full flex items-center justify-center shadow-lg hover:shadow-[#c5a55a]/30 hover:scale-110 transition-all duration-300 group"
        aria-label="Contactar por WhatsApp"
      >
        <div className="absolute inset-0 bg-[#c5a55a] rounded-full animate-ping opacity-20" />
        <MessageCircle size={24} className="relative z-10 group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  )
}
