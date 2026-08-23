'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    id: 1,
    title: 'Estilo que te representa',
    subtitle: 'Ropa y gorras de alta calidad para hombres que marcan la diferencia.',
    cta: 'VER COLECCION',
    ctaLink: '/tienda',
    bg: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=1400&h=700&fit=crop&crop=center',
  },
  {
    id: 2,
    title: 'Nuevos Lanzamientos',
    subtitle: 'Descubre las ultimas tendencias en moda urbana premium.',
    cta: 'VER NOVEDADES',
    ctaLink: '/tienda?category=nuevos',
    bg: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1400&h=700&fit=crop&crop=center',
  },
  {
    id: 3,
    title: 'Coleccion Gorras',
    subtitle: 'Disenos exclusivos que completan tu estilo personal.',
    cta: 'VER GORRAS',
    ctaLink: '/tienda?category=gorras',
    bg: 'https://images.unsplash.com/photo-1525740615880-50bb88fe0b1f?w=1400&h=700&fit=crop&crop=center',
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlaying, next])

  const slide = slides[current]

  return (
    <section 
      className="relative min-h-screen flex items-center overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background Images - All stacked, only current visible */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={s.bg} 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-[#0a0a0a]/70 to-[#0a0a0a]/50" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-8">
            <h1 
              key={slide.id}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight animate-fade-in-up"
            >
              <span className="block text-white">{slide.title.split(' ').slice(0, 2).join(' ')}</span>
              <span className="block text-gold-gradient mt-2">{slide.title.split(' ').slice(2).join(' ')}</span>
            </h1>
            
            <p key={`sub-${slide.id}`} className="text-[#a0a0a0] text-lg max-w-md leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              {slide.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Link
                href={slide.ctaLink}
                className="btn-gold inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg text-base font-semibold"
              >
                {slide.cta} <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* Logo - Centered on right */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div key={`logo-${slide.id}`} className="relative animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <img 
                src="/images/logo/ct-logo.png" 
                alt="C&T Store" 
                className="w-[420px] h-auto drop-shadow-2xl"
                style={{ filter: 'drop-shadow(0 0 80px rgba(197, 165, 90, 0.25))' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prev}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/30 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-[#c5a55a] hover:border-[#c5a55a]/30 hover:bg-[#c5a55a]/10 transition-all duration-300 z-20"
      >
        <ChevronLeft size={20} />
      </button>
      <button 
        onClick={next}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/30 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-[#c5a55a] hover:border-[#c5a55a]/30 hover:bg-[#c5a55a]/10 transition-all duration-300 z-20"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current 
                ? 'w-8 h-2 bg-[#c5a55a]' 
                : 'w-2 h-2 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-20">
        <div 
          className="h-full bg-[#c5a55a] transition-all duration-300"
          style={{ width: `${((current + 1) / slides.length) * 100}%` }}
        />
      </div>
    </section>
  )
}
