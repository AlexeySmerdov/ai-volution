export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'teacher' | 'student'
  avatar?: string
  created: string
  updated: string
}

export interface Course {
  id: string
  title: string
  description: string
  instructor: string
  price: number
  category: string
  level: 'beginner' | 'intermediate' | 'advanced'
  thumbnail?: string
  created: string
  updated: string
}

export interface Lesson {
  id: string
  title: string
  content: string
  course: string
  order: number
  videoUrl?: string
  duration?: number
  created: string
  updated: string
}

export interface Enrollment {
  id: string
  user: string
  course: string
  progress: number
  completed: boolean
  enrolledAt: string
}
