'use client'

import {
  HomeIcon,
  RectangleStackIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  TrophyIcon,
  Cog6ToothIcon,
  UserGroupIcon,
  StarIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

export default function Sidebar() {
  const menuItems = [
    { icon: HomeIcon, label: 'Главная', active: false },
    { icon: RectangleStackIcon, label: 'Каталог курсов', active: true },
    { icon: ClipboardDocumentListIcon, label: 'Задания', active: false },
    { icon: ChartBarIcon, label: 'Прогресс', active: false },
    { icon: CalendarDaysIcon, label: 'Расписание', active: false },
    { icon: ChatBubbleLeftRightIcon, label: 'Форум', active: false },
    { icon: DocumentTextIcon, label: 'Материалы', active: false },
    { icon: TrophyIcon, label: 'Достижения', active: false },
    { icon: Cog6ToothIcon, label: 'Настройки', active: false },
  ]

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col min-h-screen sticky top-16">
      {/* Navigation Menu */}
      <nav className="px-6 py-6">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <div className={`w-full px-3 py-2 rounded-lg flex items-center gap-3 transition-colors ${
                item.active
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}>
                <item.icon className={`w-5 h-5 ${item.active ? 'text-blue-700' : 'text-gray-600'}`} />
                <span className={`text-sm font-medium ${item.active ? 'text-blue-700' : 'text-gray-700'}`}>
                  {item.label}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </nav>

      {/* Statistics Section */}
      <div className="px-6 py-4 border-t border-gray-100">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">
          Быстрая статистика
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Активные курсы</span>
            <span className="text-sm font-semibold text-blue-600">3</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Доступно курсов</span>
            <span className="text-sm font-semibold text-green-600">127</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Завершенных</span>
            <span className="text-sm font-semibold text-orange-600">8</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
