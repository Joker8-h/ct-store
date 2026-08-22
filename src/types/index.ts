export interface ProductType {
  id: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice?: number | null
  image: string
  images?: string | null
  categoryId: string
  category?: CategoryType
  tags?: string | null
  stock: number
  featured: boolean
  active: boolean
}

export interface CategoryType {
  id: string
  name: string
  slug: string
  description?: string | null
  image?: string | null
  order: number
  active: boolean
  _count?: { products: number }
}

export interface OrderType {
  id: string
  orderNumber: number
  customerName: string
  customerPhone: string
  customerEmail?: string | null
  customerAddress: string
  customerBarrio?: string | null
  customerCity: string
  customerNotes?: string | null
  items: OrderItemType[]
  total: number
  status: string
  paymentMethod: string
  whatsappSent: boolean
  adminNotes?: string | null
  createdAt: string
  updatedAt: string
}

export interface OrderItemType {
  id: string
  productId: string
  product?: ProductType
  quantity: number
  price: number
  name: string
  image: string
}

export interface SettingsType {
  storeName: string
  storeDescription?: string
  whatsappNumber: string
  nequiNumber: string
  nequiName: string
  address: string
  termsText: string
}

export interface CartItem {
  id: string
  name: string
  slug: string
  price: number
  image: string
  quantity: number
  stock: number
}