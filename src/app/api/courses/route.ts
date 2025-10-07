import { NextRequest, NextResponse } from 'next/server'
import pb from '@/lib/pocketbase'

export async function GET() {
  try {
    const courses = await pb.collection('courses').getList(1, 50, {
      sort: '-created',
    })
    return NextResponse.json(courses)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const course = await pb.collection('courses').create(body)
    return NextResponse.json(course, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create course' }, { status: 500 })
  }
}
