'use client'

import { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'
import CourseCard from './CourseCard'
import CategoryCard from './CategoryCard'
import StatsCard from './StatsCard'
import SearchFilters from './SearchFilters'
import AllCourses from './AllCourses'
import LearningPaths from './LearningPaths'
import TopInstructors from './TopInstructors'
import SuccessStories from './SuccessStories'
import Newsletter from './Newsletter'
import { mockCourses, mockMyCourses, categories, instructors, successStories } from '@/lib/data'
import {
  RectangleStackIcon,
  UserGroupIcon,
  StarIcon
} from '@heroicons/react/24/outline'

export default function CourseCatalog() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <Header />

      {/* Main Content */}
      <div className="flex min-h-[calc(100vh-64px)]">
        <Sidebar />

        <main className="flex-1 bg-gray-50">
          {/* Page Title and Stats */}
          <div className="bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Каталог курсов
                  </h1>
                  <p className="text-gray-600 text-base mb-6">
                    Выберите курс для начала обучения или продолжения изучения
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <StatsCard icon={<RectangleStackIcon className="w-5 h-5 text-blue-600" />} title="курсов доступно" value="127" color="blue" />
                    <StatsCard icon={<UserGroupIcon className="w-5 h-5 text-green-600" />} title="студентов" value="45,892" color="green" />
                    <StatsCard icon={<StarIcon className="w-5 h-5 text-yellow-500" />} title="средний рейтинг" value="4.8" color="yellow" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <SearchFilters />
            </div>
          </div>

          {/* Content */}
          <div className="bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {/* Recommended Courses */}
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Рекомендуемые курсы
                  </h2>
                  <button className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors">
                    Все рекомендации
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockCourses.map((course) => (
                    <CourseCard key={course.id} course={course} variant="default" />
                  ))}
                </div>
              </section>

              {/* My Courses */}
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Мои курсы
                  </h2>
                  <button className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors">
                    Все мои курсы
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockMyCourses.map((course) => (
                    <CourseCard key={course.id} course={course} variant="my-course" />
                  ))}
                </div>
              </section>

              {/* Categories */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Категории курсов
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {categories.map((category) => (
                    <CategoryCard key={category.name} {...category} />
                  ))}
                </div>
              </section>

              {/* Learning Paths */}
              <LearningPaths />

              {/* Top Instructors */}
              <TopInstructors />

              {/* Success Stories */}
              <SuccessStories />

              {/* All Courses */}
              <AllCourses />

              {/* Newsletter */}
              <Newsletter />
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
