'use client'

import { Suspense, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Header from '@/components/store/Header'
import Footer from '@/components/store/Footer'
import ProductCard from '@/components/store/ProductCard'
import WhatsAppButton from '@/components/store/WhatsAppButton'
import { Filter, Grid, List } from 'lucide-react'
import { ProductType, CategoryType } from '@/types'

function TiendaContent() {
  const searchParams = useSearchParams()
  const categorySlug = searchParams.get('category')
  const searchQuery = searchParams.get('search')

  const [products, setProducts] = useState<ProductType[]>([])
  const [categories, setCategories] = useState<CategoryType[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categorySlug)

  useEffect(() => { setSelectedCategory(categorySlug) }, [categorySlug])

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const tagMap: Record<string, string> = { nuevos: 'NUEVO', ofertas: 'OFERTA' }
        const tag = tagMap[selectedCategory || '']
        let url = '/api/products'
        if (searchQuery) {
          url = `/api/products?search=${encodeURIComponent(searchQuery)}`
        } else if (tag) {
          url = `/api/products?tag=${tag}`
        } else if (selectedCategory) {
          url = `/api/products?category=${selectedCategory}`
        }
        const [prodRes, catRes] = await Promise.all([fetch(url), fetch('/api/categories')])
        const prodData = await prodRes.json()
        const catData = await catRes.json()
        setProducts(prodData.products || [])
        setCategories(catData || [])
      } catch (err) { console.error(err) }
      finally { setLoading(false) }
    }
    fetchData()
  }, [selectedCategory, searchQuery])

  const handleCategoryChange = (slug: string | null) => {
    setSelectedCategory(slug)
    window.history.pushState({}, '', slug ? `/tienda?category=${slug}` : '/tienda')
  }

  const currentCategory = categories.find((c) => c.slug === selectedCategory)

  return (
    <>
      <Header />
      <main className="min-h-screen pt-28 pb-16 pb-mobile">
        {/* Hero Banner */}
        <div className="relative py-16 mb-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0d0d0d] to-[#0a0a0a]" />
          <div className="absolute inset-0 bg-[url('/images/noise-texture.svg')] opacity-30" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-[#c5a55a] text-sm font-medium tracking-widest uppercase">Tienda</span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                {searchQuery ? `Resultados para "${searchQuery}"` : currentCategory ? currentCategory.name : 'Nuestra Coleccion'}
              </h1>
              {currentCategory?.description && (
                <p className="text-[#808080] text-lg max-w-2xl mx-auto">{currentCategory.description}</p>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pills - Mobile */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide lg:hidden">
            <button 
              onClick={() => handleCategoryChange(null)} 
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !selectedCategory 
                  ? 'bg-[#c5a55a] text-black' 
                  : 'bg-[#111111] text-[#808080] border border-[#1a1a1a] hover:border-[#c5a55a]/30'
              }`}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button 
                key={cat.id} 
                onClick={() => handleCategoryChange(cat.slug)} 
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.slug 
                    ? 'bg-[#c5a55a] text-black' 
                    : 'bg-[#111111] text-[#808080] border border-[#1a1a1a] hover:border-[#c5a55a]/30'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:block lg:w-64 shrink-0">
              <div className="card-premium rounded-2xl p-6 sticky top-28">
                <div className="flex items-center gap-2 mb-6">
                  <Filter size={18} className="text-[#c5a55a]" />
                  <h3 className="text-white font-semibold">Filtros</h3>
                </div>
                <div className="space-y-2">
                  <button 
                    onClick={() => handleCategoryChange(null)} 
                    className={`block w-full text-left px-4 py-3 rounded-xl text-sm transition-all ${
                      !selectedCategory 
                        ? 'bg-[#c5a55a]/10 text-[#c5a55a] border border-[#c5a55a]/30' 
                        : 'text-[#808080] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Todos los productos
                  </button>
                  {categories.map((cat) => (
                    <button 
                      key={cat.id} 
                      onClick={() => handleCategoryChange(cat.slug)} 
                      className={`block w-full text-left px-4 py-3 rounded-xl text-sm transition-all ${
                        selectedCategory === cat.slug 
                          ? 'bg-[#c5a55a]/10 text-[#c5a55a] border border-[#c5a55a]/30' 
                          : 'text-[#808080] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {cat.name}
                      {cat._count && <span className="text-[#666] ml-2">({cat._count.products})</span>}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <p className="text-[#666] text-sm">
                  {loading ? 'Cargando...' : `${products.length} producto${products.length !== 1 ? 's' : ''}`}
                </p>
              </div>
              
              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="card-premium rounded-2xl overflow-hidden">
                      <div className="aspect-square skeleton" />
                      <div className="p-5 space-y-3">
                        <div className="h-4 skeleton rounded w-3/4" />
                        <div className="h-4 skeleton rounded w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : products.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 card-premium rounded-2xl">
                  <p className="text-[#666] text-lg mb-4">
                    {searchQuery ? `No se encontraron productos para "${searchQuery}"` : 'No se encontraron productos'}
                  </p>
                  <button 
                    onClick={() => window.history.pushState({}, '', '/tienda')} 
                    className="text-[#c5a55a] hover:underline"
                  >
                    Ver todos los productos
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default function TiendaPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-[#c5a55a]/30 border-t-[#c5a55a] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#666]">Cargando...</p>
        </div>
      </div>
    }>
      <TiendaContent />
    </Suspense>
  )
}