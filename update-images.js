const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const imageMap = {
    'gorra-clasica-negra': 'https://images.unsplash.com/photo-1525740615880-50bb88fe0b1f?w=600&h=600&fit=crop&crop=top',
    'hoodie-gold-edition': 'https://images.unsplash.com/photo-1680292783974-a9a336c10366?w=600&h=600&fit=crop',
    'camiseta-classic-ct': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
    'gorra-trucker-gold': 'https://images.unsplash.com/photo-1589831377283-33cb1cc6bd5d?w=600&h=600&fit=crop',
    'hoodie-zipper-ct': 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop',
    'gorra-black-premium': 'https://images.unsplash.com/photo-1591818343198-4ff334074580?w=600&h=600&fit=crop',
    'gorra-grey-classic': 'https://images.unsplash.com/photo-1533603531139-2c4d04df8f16?w=600&h=600&fit=crop',
    'gorra-beige-ct': 'https://images.unsplash.com/photo-1620327467532-6ebaca6273ed?w=600&h=600&fit=crop',
    'gorra-snapback-ct': 'https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?w=600&h=600&fit=crop',
    'gorra-camo-ct': 'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=600&h=600&fit=crop',
  }

  for (const [slug, image] of Object.entries(imageMap)) {
    await prisma.product.updateMany({ where: { slug }, data: { image } })
    console.log(`Updated ${slug}`)
  }
  console.log('Done!')
}

main().catch(console.error).finally(() => prisma.$disconnect())
