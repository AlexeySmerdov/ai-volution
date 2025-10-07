'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  return (
    <section className="mb-12">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 lg:p-12">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Не пропустите новые курсы!
          </h2>
          <p className="text-blue-100 text-base lg:text-lg mb-8">
            Подпишитесь на рассылку и получайте уведомления о новых курсах, скидках и полезных материалах
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Ваш email адрес"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Подписаться
            </button>
          </div>

          <p className="text-blue-200 text-sm mt-4">
            Отписаться можно в любое время. Никакого спама!
          </p>
        </div>
      </div>
    </section>
  )
}
