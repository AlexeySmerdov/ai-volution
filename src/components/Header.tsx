'use client'

import { useState } from 'react'
import {
  MagnifyingGlassIcon,
  BellIcon,
  UserIcon,
  ChevronDownIcon,
  Squares2X2Icon
} from '@heroicons/react/24/outline'

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="w-full h-16 bg-white border-b border-gray-200 flex items-center justify-center sticky top-0 z-50">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Squares2X2Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">
                AI-Volution
              </div>
              <div className="text-xs text-gray-500">
                Learning Management System
              </div>
            </div>
          </div>

          {/* Search Section */}
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Поиск курсов, материалов, заданий..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Actions Section */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="relative">
              <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100">
                <BellIcon className="w-5 h-5 text-gray-600" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-medium">3</span>
                </span>
              </button>
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600"></div>
              <div className="hidden sm:block">
                <div className="text-sm font-medium text-gray-900">Анна Петрова</div>
                <div className="text-xs text-gray-500">Студент</div>
              </div>
              <ChevronDownIcon className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}