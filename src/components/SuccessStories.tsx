import { successStories } from '@/lib/data'

export default function SuccessStories() {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Истории успеха
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {successStories.map((story) => (
          <div key={story.name} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-full flex-shrink-0"
                style={{
                  background: story.name === 'Алексей Козлов' ? 'linear-gradient(135deg, #10B981, #059669)' :
                             story.name === 'Ольга Кузнецова' ? 'linear-gradient(135deg, #8B5CF6, #7C3AED)' :
                             'linear-gradient(135deg, #F59E0B, #D97706)'
                }}
              ></div>
              <div>
                <div className="text-base font-semibold text-gray-900">
                  {story.name}
                </div>
                <div className="text-sm text-gray-600">
                  {story.role}
                </div>
              </div>
            </div>
            <blockquote className="text-gray-700 mb-4">
              &ldquo;{story.story.split('!')[0]}!&rdquo;
            </blockquote>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>Курс: {story.course}</span>
              <span>•</span>
              <span>{story.timeAgo}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
