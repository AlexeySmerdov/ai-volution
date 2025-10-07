import { Course } from '@/lib/types'

async function getCourses(): Promise<Course[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/courses`, {
    cache: 'no-store'
  })

  if (!res.ok) {
    throw new Error('Failed to fetch courses')
  }

  return res.json()
}

export default async function CourseList() {
  const courses = await getCourses()

  if (courses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Курсы не найдены</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          {course.thumbnail && (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-48 object-cover"
            />
          )}
          <div className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-blue-600 font-medium uppercase tracking-wide">
                {course.category}
              </span>
              <span className={`text-sm px-2 py-1 rounded-full ${
                course.level === 'beginner' ? 'bg-green-100 text-green-800' :
                course.level === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {course.level === 'beginner' ? 'Начинающий' :
                 course.level === 'intermediate' ? 'Средний' : 'Продвинутый'}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {course.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
              {course.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-gray-900">
                {course.price === 0 ? 'Бесплатно' : `$${course.price}`}
              </span>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm">
                Записаться
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
