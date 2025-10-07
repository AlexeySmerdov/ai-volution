import { NextRequest, NextResponse } from 'next/server'
import pb from '@/lib/pocketbase'

type Params = Promise<{ id: string }>

export async function GET(request: NextRequest, { params }: { params: Params }) {
  try {
    const { id } = await params
    const course = await pb.collection('courses').getOne(id)
    return NextResponse.json(course)
  } catch (error) {
    return NextResponse.json({ error: 'Course not found' }, { status: 404 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Params }) {
  try {
    const { id } = await params
    const body = await request.json()
    const course = await pb.collection('courses').update(id, body)
    return NextResponse.json(course)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update course' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Params }) {
  try {
    const { id } = await params
    await pb.collection('courses').delete(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete course' }, { status: 500 })
  }
}
