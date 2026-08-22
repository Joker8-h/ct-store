const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create admin
  await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: 'admin123',
      name: 'Administrador',
      role: 'admin',
    },
  })
  console.log('Admin user created')

  // Create settings
  await prisma.settings.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      storeName: 'C&T STORE',
      storeDescription: 'Estilo, calidad y actitud en cada prenda.',
      whatsappNumber: '573001234567',
      nequiNumber: '573001234567',
      nequiName: 'Carlos Perez',
    },
  })
  console.log('Settings created')

  // Create categories
  const gorras = await prisma.category.upsert({
    where: { slug: 'gorras' },
    update: {},
    create: { name: 'Gorras', slug: 'gorras', description: 'Diseños exclusivos para completar tu estilo.', order: 1 },
  })

  const ropa = await prisma.category.upsert({
    where: { slug: 'ropa' },
    update: {},
    create: { name: 'Ropa', slug: 'ropa', description: 'Hoodies, camisetas y más.', order: 2 },
  })

  const nuevos = await prisma.category.upsert({
    where: { slug: 'nuevos' },
    update: {},
    create: { name: 'Nuevos', slug: 'nuevos', description: 'Los últimos lanzamientos de C&T Store.', order: 3 },
  })

  const ofertas = await prisma.category.upsert({
    where: { slug: 'ofertas' },
    update: {},
    create: { name: 'Ofertas', slug: 'ofertas', description: 'Descuentos especiales en productos seleccionados.', order: 4 },
  })
  console.log('Categories created')

  // Create products
  const products = [
    { name: 'Gorra Clásica Negra', description: 'Gorra clásica en color negro con logo bordado de C&T Store. Material de alta calidad, ajuste cómodo y diseño atemporal.', price: 89900, originalPrice: null, categoryId: gorras.id, tags: ['NUEVO'], stock: 24, featured: true },
    { name: 'Hoodie Gold Edition', description: 'Hoodie premium con detalles dorados. Tejido interior suave, corte moderno y acabados de lujo.', price: 139900, originalPrice: 179900, categoryId: ropa.id, tags: ['OFERTA'], stock: 15, featured: true },
    { name: 'Camiseta Classic CT', description: 'Camiseta básica con logo CT. Algodón 100% premium, cómoda y versátil para el día a día.', price: 69900, originalPrice: 89900, categoryId: ropa.id, tags: ['OFERTA'], stock: 30, featured: false },
    { name: 'Gorra Trucker Gold', description: 'Gorra trucker con paneles de malla y visera dorada. Estilo urbano con toques premium.', price: 94900, originalPrice: null, categoryId: gorras.id, tags: ['NUEVO'], stock: 18, featured: true },
    { name: 'Hoodie Zipper CT', description: 'Hoodie con cierre completo y logo CT. Ideal para capas, con bolsillos y capucha adjustable.', price: 149900, originalPrice: 179900, categoryId: ropa.id, tags: ['OFERTA'], stock: 12, featured: true },
    { name: 'Gorra Black Premium', description: 'Edición premium en negro absoluto. Acabados de lujo, correa metálica y bordado perfecto.', price: 99900, originalPrice: null, categoryId: gorras.id, tags: ['NUEVO'], stock: 20, featured: false },
    { name: 'Gorra Grey Classic', description: 'Gorra en gris clásico con logo CT bordado. Versátil y cómoda para cualquier ocasión.', price: 89900, originalPrice: null, categoryId: gorras.id, tags: ['NUEVO'], stock: 22, featured: false },
    { name: 'Gorra Beige CT', description: 'Gorra beige con detalles negros y logo CT. Color neutro que combina con todo.', price: 84900, originalPrice: 109900, categoryId: gorras.id, tags: ['OFERTA'], stock: 16, featured: false },
    { name: 'Gorra Snapback CT', description: 'Snapback clásico con logo CT elevado. Ajuste snapback universal, visera plana.', price: 99900, originalPrice: null, categoryId: gorras.id, tags: ['NUEVO'], stock: 19, featured: false },
    { name: 'Gorra Camo CT', description: 'Gorra con estampado camuflaje y logo CT. Diseño exclusivo para los más atrevidos.', price: 94900, originalPrice: null, categoryId: gorras.id, tags: ['NUEVO'], stock: 14, featured: false },
  ]

  for (const product of products) {
    const slug = product.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    await prisma.product.upsert({
      where: { slug },
      update: {},
      create: {
        ...product,
        slug,
        image: '/images/products/placeholder.svg',
        tags: JSON.stringify(product.tags),
        active: true,
      },
    })
  }
  console.log('Products created')

  console.log('Seed completed!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())