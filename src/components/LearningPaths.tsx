export default function LearningPaths() {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Траектории обучения
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Fullstack разработчик</h3>
              <p className="text-blue-100 text-base">Комплексная программа для изучения фронтенда и бэкенда</p>
            </div>
            <div className="bg-white/20 rounded-xl p-2">
              <div className="w-6 h-6 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="space-y-3 mb-8">
            {[
              { step: 1, title: "HTML, CSS, JavaScript" },
              { step: 2, title: "React или Vue.js" },
              { step: 3, title: "Node.js и базы данных" },
              { step: 4, title: "Финальный проект" }
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-3">
                <div className="bg-white/20 rounded-lg p-2 min-w-[32px] h-8 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{item.step}</span>
                </div>
                <span className="text-white text-sm">{item.title}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm mb-1">Длительность</p>
              <p className="text-white text-base font-semibold">6 месяцев</p>
            </div>
            <button className="bg-white text-blue-600 px-4 py-2 rounded-lg text-base font-semibold">
              Начать путь
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Data Scientist</h3>
              <p className="text-green-100 text-base">Станьте специалистом по анализу данных и машинному обучению</p>
            </div>
            <div className="bg-white/20 rounded-xl p-2">
              <div className="w-6 h-6 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="space-y-3 mb-8">
            {[
              { step: 1, title: "Python и статистика" },
              { step: 2, title: "Pandas, NumPy, Matplotlib" },
              { step: 3, title: "Machine Learning" },
              { step: 4, title: "Реальные проекты" }
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-3">
                <div className="bg-white/20 rounded-lg p-2 min-w-[32px] h-8 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{item.step}</span>
                </div>
                <span className="text-white text-sm">{item.title}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm mb-1">Длительность</p>
              <p className="text-white text-base font-semibold">8 месяцев</p>
            </div>
            <button className="bg-white text-green-600 px-4 py-2 rounded-lg text-base font-semibold">
              Начать путь
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
