'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ShoppingCart, Eye } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { formatCurrency } from '@/lib/utils'
import Badge from '@/components/ui/Badge'

interface ProductCardProps {
  product: {
    id: string
    name: string
    slug: string
    price: number
    originalPrice?: number | null
    image: string
    tags?: string | null
    stock: number
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCart((s) => s.addItem)
  const router = useRouter()

  let tags: string[] = []
  try { tags = product.tags ? JSON.parse(product.tags) : [] } catch { tags = [] }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
      stock: product.stock,
    })
  }

  return (
    <Link href={`/tienda/${product.slug}`} className="group block">
      <div className="card-premium rounded-2xl overflow-hidden">
        {/* Image */}
        <div className="product-image-container aspect-square flex items-center justify-center">
          {product.image && product.image !== '/images/products/placeholder.svg' ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <>
              <div className="absolute inset-0 bg-[url('/images/leather-texture.svg')] opacity-20" />
              <div className="relative text-[#c5a55a]/20 text-7xl font-bold group-hover:scale-110 transition-transform duration-500" style={{ fontFamily: 'var(--font-playfair)' }}>
                CT
              </div>
            </>
          )}

          {/* Tags */}
          {tags.length > 0 && (
            <div className="absolute top-4 left-4 flex gap-2 z-10">
              {tags.includes('NUEVO') && <Badge variant="nuevo">Nuevo</Badge>}
              {tags.includes('OFERTA') && <Badge variant="oferta">Oferta</Badge>}
            </div>
          )}

          {/* Hover Actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3 z-10">
            <button
              onClick={handleAddToCart}
              className="p-3 bg-[#c5a55a] text-black rounded-full hover:scale-110 transition-transform"
            >
              <ShoppingCart size={18} />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); router.push(`/tienda/${product.slug}`) }}
              className="p-3 bg-white/10 backdrop-blur-sm text-white rounded-full hover:scale-110 transition-transform"
            >
              <Eye size={18} />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className="text-white font-semibold mb-2 truncate group-hover:text-[#c5a55a] transition-colors text-sm">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-[#c5a55a] font-bold">{formatCurrency(product.price)}</span>
            {product.originalPrice && (
              <span className="text-[#666] text-xs line-through">{formatCurrency(product.originalPrice)}</span>
            )}
          </div>
          {product.stock <= 5 && product.stock > 0 && (
            <p className="text-[#d4af37] text-xs mt-2">Solo {product.stock} disponibles</p>
          )}
          {product.stock === 0 && (
            <p className="text-red-400 text-xs mt-2">Agotado</p>
          )}
        </div>
      </div>
    </Link>
  )
}
