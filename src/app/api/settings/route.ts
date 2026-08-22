import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    let settings = await prisma.settings.findUnique({ where: { id: 'singleton' } })
    if (!settings) {
      settings = await prisma.settings.create({ data: { id: 'singleton' } })
    }
    return NextResponse.json(settings)
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener configuración' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token = request.headers.get('x-admin-token')
    if (!token) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const { storeName, storeDescription, whatsappNumber, nequiNumber, nequiName, address, termsText } = body

    const updateData: Record<string, unknown> = {}
    if (storeName !== undefined) updateData.storeName = storeName
    if (storeDescription !== undefined) updateData.storeDescription = storeDescription
    if (whatsappNumber !== undefined) updateData.whatsappNumber = whatsappNumber
    if (nequiNumber !== undefined) updateData.nequiNumber = nequiNumber
    if (nequiName !== undefined) updateData.nequiName = nequiName
    if (address !== undefined) updateData.address = address
    if (termsText !== undefined) updateData.termsText = termsText

    const settings = await prisma.settings.upsert({
      where: { id: 'singleton' },
      update: updateData,
      create: { id: 'singleton', ...updateData },
    })

    return NextResponse.json(settings)
  } catch (error) {
    return NextResponse.json({ error: 'Error al actualizar configuración' }, { status: 500 })
  }
}