import {
  RssIcon,
  PlayIcon,
  CameraIcon,
  LinkIcon
} from '@heroicons/react/24/outline'

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <RssIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">AI-Volution</h3>
                <p className="text-gray-400 text-sm">Learning Management System</p>
              </div>
            </div>
            <p className="text-gray-400 text-base mb-6">
              Современная платформа для онлайн-обучения с лучшими курсами от экспертов индустрии.
            </p>
            <div className="flex gap-4">
              <PlayIcon className="w-6 h-6 text-gray-400" />
              <CameraIcon className="w-6 h-6 text-gray-400" />
              <LinkIcon className="w-6 h-6 text-gray-400" />
              <RssIcon className="w-6 h-6 text-gray-400" />
            </div>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white mb-4">Курсы</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white">Программирование</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Дизайн</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Маркетинг</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Данные</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Бизнес</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white mb-4">Поддержка</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white">Справочный центр</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Связаться с нами</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Сообщество</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Статус системы</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white mb-4">Компания</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white">О нас</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Карьера</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Пресс-центр</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Партнеры</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Инвесторы</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex items-center justify-between">
          <p className="text-gray-400 text-sm">
            © 2024 AI-Volution. Все права защищены.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white text-sm">Политика конфиденциальности</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm">Условия использования</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm">Файлы cookie</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
