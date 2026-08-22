export interface OrderData {
  orderNumber: number
  customerName: string
  customerPhone: string
  customerAddress: string
  customerBarrio?: string
  customerCity: string
  items: Array<{ name: string; quantity: number; price: number }>
  total: number
}

export function generateWhatsAppLink(adminPhone: string, order: OrderData): string {
  const itemsText = order.items
    .map((item) => '  ' + item.name + ' x' + item.quantity + ' - $' + item.price.toLocaleString('es-CO'))
    .join('%0A')

  const message = 'Hola C&T STORE %F0%9F%8D%8D%0A%0AQuiero realizar el pedido #' + String(order.orderNumber).padStart(4, '0') + ':%0A%0A' + itemsText + '%0A%0ATOTAL: $' + order.total.toLocaleString('es-CO') + ' COP%0A%0ADatos del cliente:%0ANombre: ' + order.customerName + '%0ATel%C3%A9fono: ' + order.customerPhone + '%0ADirecci%C3%B3n: ' + order.customerAddress + ', ' + (order.customerBarrio || '') + ', ' + order.customerCity + '%0A%0AYa realic%C3%A9 el pago por Nequi, env%C3%ADo el comprobante.'

  const cleanPhone = adminPhone.replace(/[^0-9]/g, '')
  return 'https://wa.me/' + cleanPhone + '?text=' + message
}