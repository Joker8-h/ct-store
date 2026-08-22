'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/store/Header'
import Footer from '@/components/store/Footer'
import WhatsAppButton from '@/components/store/WhatsAppButton'
import { useCart } from '@/hooks/useCart'
import { formatCurrency } from '@/lib/utils'
import { ShoppingCart, Minus, Plus, Truck, Shield, CheckCircle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import Badge from '@/components/ui/Badge'

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const router = useRouter()
  const addItem = useCart((s) => s.addItem)
  const [product, setProduct] = useState<Record<string, unknown> | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products?slug=${slug}`)
        const data = await res.json()
        const found = data.products?.[0] || null
        setProduct(found)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [slug])

  const handleAddToCart = () => {
    if (!product) return
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id as string,
        name: product.name as string,
        slug: product.slug as string,
        price: product.price as number,
        image: product.image as string,
        stock: product.stock as number,
      })
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-28 pb-16 pb-mobile">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
              <div className="aspect-square bg-[#111111] border border-[#1a1a1a] rounded-xl" />
              <div className="space-y-4">
                <div className="h-8 bg-[#111111] rounded w-3/4" />
                <div className="h-6 bg-[#111111] rounded w-1/4" />
                <div className="h-24 bg-[#111111] rounded" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  if (!product) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-28 pb-16 pb-mobile flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Producto no encontrado</h1>
            <Link href="/tienda" className="text-[#c5a55a] hover:underline">Volver a la tienda</Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  let tags: string[] = []
  try { tags = product.tags ? JSON.parse(product.tags as string) : [] } catch { tags = [] }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-28 pb-16 pb-mobile">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-8">
            <button onClick={() => router.back()} className="flex items-center gap-2 text-[#666] hover:text-[#c5a55a] transition-colors text-sm">
              <ArrowLeft size={16} /> Volver
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="aspect-square bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] border border-[#1a1a1a] rounded-xl flex items-center justify-center relative overflow-hidden">
              {product.image && product.image !== '/images/products/placeholder.svg' ? (
                <img src={product.image as string} alt={product.name as string} className="w-full h-full object-cover" />
              ) : (
                <div className="text-[#c5a55a]/20 text-[120px] font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>
                  CT
                </div>
              )}
              {tags.length > 0 && (
                <div className="absolute top-4 left-4 flex gap-2">
                  {tags.includes('NUEVO') && <Badge variant="nuevo">Nuevo</Badge>}
                  {tags.includes('OFERTA') && <Badge variant="oferta">Oferta</Badge>}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                {product.name as string}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-[#c5a55a]">{formatCurrency(product.price as number)}</span>
                {product.originalPrice ? (
                  <span className="text-lg text-[#666] line-through">{formatCurrency(product.originalPrice as number)}</span>
                ) : null}
              </div>

              <p className="text-[#a0a0a0] leading-relaxed mb-8">
                {product.description as string}
              </p>

              <div className="flex items-center gap-2 mb-8">
                <span className="text-[#a0a0a0] text-sm">Stock:</span>
                <span className={`text-sm font-medium ${(product.stock as number) > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {(product.stock as number) > 0 ? `${product.stock} disponibles` : 'Agotado'}
                </span>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[#a0a0a0] text-sm">Cantidad:</span>
                <div className="flex items-center border border-[#1a1a1a] rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-[#a0a0a0] hover:text-white transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-6 py-3 text-white font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock as number, quantity + 1))}
                    className="p-3 text-[#a0a0a0] hover:text-white transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                disabled={(product.stock as number) <= 0}
                className={`w-full py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-3 transition-all ${
                  added
                    ? 'bg-green-500 text-white'
                    : (product.stock as number) > 0
                    ? 'bg-[#c5a55a] text-black hover:bg-[#b8972e]'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
              >
                <ShoppingCart size={20} />
                {added ? '¡Agregado!' : (product.stock as number) > 0 ? 'AGREGAR AL CARRITO' : 'AGOTADO'}
              </button>

              {/* Benefits */}
              <div className="mt-8 space-y-3">
                {[
                  { icon: Truck, text: 'Envío a todo Colombia' },
                  { icon: CheckCircle, text: 'Producto de calidad garantizada' },
                  { icon: Shield, text: 'Compra 100% segura' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3 text-[#a0a0a0] text-sm">
                    <item.icon size={16} className="text-[#c5a55a]" />
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}