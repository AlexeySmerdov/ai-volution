interface Course {
  id: string
  title: string
  description: string
  instructor: string
  price: number
  category: string
  level: 'beginner' | 'intermediate' | 'advanced'
  rating: number
  students: number
  duration: string
  lessons: number
  thumbnail: string
  status: 'popular' | 'new' | 'discount' | 'active' | 'completed'
}

import {
  HeartIcon,
  InformationCircleIcon,
  StarIcon,
  UserGroupIcon,
  ClockIcon
} from '@heroicons/react/24/outline'
import Image from 'next/image'

interface CourseCardProps {
  course: Course
  variant?: 'default' | 'compact' | 'my-course'
}

export default function CourseCard({ course, variant = 'default' }: CourseCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'popular': return 'bg-yellow-500'
      case 'new': return 'bg-green-500'
      case 'discount': return 'bg-orange-500'
      case 'active': return 'bg-green-500'
      case 'completed': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'popular': return 'Популярный'
      case 'new': return 'Новинка'
      case 'discount': return 'Скидка 30%'
      case 'active': return 'Активный'
      case 'completed': return 'Завершен'
      default: return status
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Программирование': return 'bg-blue-100 text-blue-700'
      case 'Дизайн': return 'bg-purple-100 text-purple-700'
      case 'Данные': return 'bg-orange-100 text-orange-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-blue-100 text-blue-700'
      case 'intermediate': return 'bg-green-100 text-green-700'
      case 'advanced': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getLevelText = (level: string) => {
    switch (level) {
      case 'beginner': return 'Начинающий'
      case 'intermediate': return 'Средний'
      case 'advanced': return 'Продвинутый'
      default: return level
    }
  }

  if (variant === 'compact') {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
        <div className="relative h-40 bg-gray-200">
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
            <HeartIcon className="w-4 h-4 text-gray-600" />
          </button>
          <div className={`absolute bottom-3 left-3 px-3 py-1 ${getCategoryColor(course.category)} rounded-md text-xs font-medium`}>
            {course.category}
          </div>
        </div>
        <div className="p-4 flex flex-col flex-1">
          <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2">
            {course.title}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-1">
            {course.description}
          </p>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-purple-600"></div>
            <span className="text-xs text-gray-600">{course.instructor}</span>
            <div className="flex items-center gap-1 ml-auto">
              <StarIcon className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              <span className="text-xs text-gray-600">{course.rating}</span>
            </div>
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-blue-600">{course.price.toLocaleString()}₽</span>
            <span className="text-xs text-gray-500">{course.duration}</span>
          </div>
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            Начать курс
          </button>
        </div>
      </div>
    )
  }

  if (variant === 'my-course') {
    const progress = course.status === 'completed' ? 100 : 73
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
        <div className="relative h-32 bg-gray-200">
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className={`absolute top-3 left-3 px-3 py-1 ${getStatusColor(course.status)} rounded-lg text-white text-xs font-medium`}>
            {getStatusText(course.status)}
          </div>
          <div className={`absolute bottom-3 right-3 px-2 py-1 ${course.status === 'completed' ? 'bg-green-600' : 'bg-black/70'} rounded text-white text-xs`}>
            {progress}%
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
            {course.title}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-1">
            {course.description}
          </p>
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-500">Прогресс</span>
              <span className={`text-xs font-medium ${course.status === 'completed' ? 'text-green-600' : 'text-blue-600'}`}>
                {progress}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${course.status === 'completed' ? 'bg-green-600' : 'bg-blue-600'}`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <button className={`w-full py-2.5 ${course.status === 'completed' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'} text-white rounded-lg text-sm font-medium transition-colors`}>
            {course.status === 'completed' ? 'Получить сертификат' : 'Продолжить обучение'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-48 bg-gray-200">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className={`absolute top-4 left-4 px-4 py-1.5 ${getStatusColor(course.status)} rounded-full text-white text-sm font-medium`}>
          {getStatusText(course.status)}
        </div>
        <button className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
          <HeartIcon className="w-4 h-4 text-gray-600" />
        </button>
        <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/70 rounded text-white text-xs">
          {course.duration}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-4">
          <span className={`px-3 py-1 ${getCategoryColor(course.category)} rounded-lg text-xs font-medium`}>
            {course.category}
          </span>
          <span className={`px-3 py-1 ${getLevelColor(course.level)} rounded-lg text-xs font-medium`}>
            {getLevelText(course.level)}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
          {course.title}
        </h3>
        <p className="text-base text-gray-600 mb-4 line-clamp-3 flex-1">
          {course.description}
        </p>
        <div className="flex items-center gap-2 mb-4">
          <div 
            className="w-6 h-6 rounded-full"
            style={{
              background: course.instructor === 'Дмитрий Иванов' ? 'linear-gradient(135deg, #4F46E5, #7C3AED)' :
                         course.instructor === 'Анна Смирнова' ? 'linear-gradient(135deg, #EC4899, #F97316)' :
                         course.instructor === 'Михаил Петров' ? 'linear-gradient(135deg, #059669, #0EA5E9)' :
                         course.instructor === 'Алексей Козлов' ? 'linear-gradient(135deg, #10B981, #059669)' :
                         course.instructor === 'Елена Волкова' ? 'linear-gradient(135deg, #3B82F6, #1D4ED8)' :
                         'linear-gradient(135deg, #8B5CF6, #7C3AED)'
            }}
          ></div>
          <span className="text-sm text-gray-600">{course.instructor}</span>
          <div className="flex items-center gap-1 ml-auto">
            <StarIcon className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm text-gray-600">
              {course.rating} ({course.students.toLocaleString()})
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <ClockIcon className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-600">{course.lessons} уроков</span>
            </div>
            <div className="flex items-center gap-1">
              <UserGroupIcon className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-600">{course.students.toLocaleString()}</span>
            </div>
          </div>
          <span className="text-2xl font-bold text-blue-600">{course.price.toLocaleString()}₽</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-base font-semibold hover:bg-blue-700 transition-colors">
            Начать курс
          </button>
          <button className="w-12 h-12 bg-white border border-gray-300 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors">
            <InformationCircleIcon className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  )
}
