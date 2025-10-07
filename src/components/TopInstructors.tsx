import { instructors } from '@/lib/data'

export default function TopInstructors() {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Лучшие преподаватели
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {instructors.map((instructor) => (
          <div key={instructor.name} className="bg-white rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline outline-1 outline-offset-[-1px] outline-gray-100 p-6">
            <div
              className="w-16 h-16 rounded-full border-gray-200 mx-auto mb-4"
              style={{
                background: instructor.name === 'Дмитрий Иванов' ? 'linear-gradient(135deg, #4F46E5, #7C3AED)' :
                           instructor.name === 'Анна Смирнова' ? 'linear-gradient(135deg, #EC4899, #F97316)' :
                           instructor.name === 'Михаил Петров' ? 'linear-gradient(135deg, #059669, #0EA5E9)' :
                           'linear-gradient(135deg, #F97316, #F59E0B)'
              }}
            ></div>
            <div className="text-center mb-2">
              <h3 className="text-base font-semibold text-gray-900 mb-1">
                {instructor.name}
              </h3>
              <p className="text-sm text-gray-600">
                {instructor.role}
              </p>
            </div>
            <div className="flex justify-center gap-6 mb-4">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600 mb-1">
                  {instructor.rating}
                </div>
                <div className="text-xs text-gray-500">Рейтинг</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-green-600 mb-1">
                  {instructor.courses}
                </div>
                <div className="text-xs text-gray-500">Курсов</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-orange-600 mb-1">
                  {instructor.students.toLocaleString()}
                </div>
                <div className="text-xs text-gray-500">Студентов</div>
              </div>
            </div>
            <button className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
              Посмотреть курсы
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
