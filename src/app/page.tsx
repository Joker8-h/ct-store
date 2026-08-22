import Header from '@/components/store/Header'
import Footer from '@/components/store/Footer'
import ProductCard from '@/components/store/ProductCard'
import WhatsAppButton from '@/components/store/WhatsAppButton'
import HeroCarousel from '@/components/store/HeroCarousel'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { prisma } from '@/lib/db'

async function getProducts() {
  try {
    const products = await prisma.product.findMany({
      where: { active: true, featured: true },
      include: { category: true },
      orderBy: { createdAt: 'desc' },
      take: 8,
    })
    return products
  } catch {
    return []
  }
}

export default async function HomePage() {
  const products = await getProducts()

  return (
    <>
      <Header />
      <main className="min-h-screen pb-mobile">
        {/* Hero Carousel */}
        <HeroCarousel />

        {/* Categories - Clean & Elegant */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0d0d0d] to-[#0a0a0a]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-[#c5a55a] text-sm font-medium tracking-widest uppercase">Categorias</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                Explora Nuestra Coleccion
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Gorras', slug: 'gorras', desc: 'Disenos exclusivos para completar tu estilo', letter: 'G' },
                { name: 'Ropa', slug: 'ropa', desc: 'Hoodies, camisetas y mas', letter: 'R' },
                { name: 'Nuevos Lanzamientos', slug: 'nuevos', desc: 'Los ultimos releases de C&T Store', letter: 'N' },
              ].map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/tienda?category=${cat.slug}`}
                  className="group card-premium rounded-2xl overflow-hidden"
                >
                  <div className="relative h-72 bg-gradient-to-br from-[#111111] to-[#0a0a0a] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/images/leather-texture.svg')] opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span 
                        className="text-[180px] font-bold text-[#c5a55a]/[0.07] select-none group-hover:text-[#c5a55a]/[0.12] transition-all duration-700 group-hover:scale-110"
                        style={{ fontFamily: 'var(--font-playfair)' }}
                      >
                        {cat.letter}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  </div>
                  <div className="p-6 relative">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#c5a55a] transition-colors" style={{ fontFamily: 'var(--font-playfair)' }}>
                      {cat.name}
                    </h3>
                    <p className="text-[#666] text-sm mb-4">{cat.desc}</p>
                    <span className="text-[#c5a55a] text-sm flex items-center gap-1 group-hover:gap-3 transition-all">
                      Ver coleccion <ChevronRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section-divider" />

        {/* Featured Products */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-[#c5a55a] text-sm font-medium tracking-widest uppercase">Destacados</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mt-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Productos Destacados
                </h2>
              </div>
              <Link href="/tienda" className="hidden md:flex text-[#c5a55a] text-sm items-center gap-2 hover:gap-3 transition-all group">
                Ver todos 
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {products.map((product: Record<string, unknown>) => (
                  <ProductCard key={product.id as string} product={product as never} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 card-premium rounded-2xl">
                <p className="text-[#666] text-lg mb-4">No hay productos destacados aun.</p>
                <Link href="/tienda" className="text-[#c5a55a] hover:underline mt-2 inline-block">
                  Ver tienda
                </Link>
              </div>
            )}

            <div className="mt-8 text-center md:hidden">
              <Link href="/tienda" className="btn-outline-gold inline-flex items-center gap-2 px-6 py-3 rounded-lg">
                Ver todos los productos <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section-divider" />

        {/* CTA */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#c5a55a]/[0.03] to-[#0a0a0a]" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-20 h-20 mx-auto mb-8">
              <img src="/images/logo/ct-logo.png" alt="C&T Store" className="w-full h-auto" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Unete a la Comunidad C&T
            </h2>
            <p className="text-[#808080] text-lg mb-8 max-w-2xl mx-auto">
              Sigue nuestras redes sociales para estar al dia con los ultimos lanzamientos, 
              ofertas exclusivas y contenido especial.
            </p>
            <div className="flex justify-center gap-4">
              <a href="#" className="btn-gold px-8 py-3 rounded-lg font-semibold inline-flex items-center gap-2">
                Instagram
              </a>
              <a href="#" className="btn-outline-gold px-8 py-3 rounded-lg font-semibold inline-flex items-center gap-2">
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}