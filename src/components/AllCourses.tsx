'use client'

import CourseCard from './CourseCard'
import { allCoursesData } from '@/lib/data'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline'

export default function AllCourses() {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Все курсы
        </h2>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">
            Показано 12 из 127 курсов
          </span>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <ChevronDownIcon className="w-4 h-4 text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <ChevronDownIcon className="w-4 h-4 text-blue-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {allCoursesData.map((course) => (
          <CourseCard key={course.id} course={course} variant="compact" />
        ))}
      </div>

      <div className="flex justify-center">
        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <span className="text-base font-medium">Загрузить еще</span>
          <ChevronDownIcon className="w-4 h-4" />
        </button>
      </div>
    </section>
  )
}
