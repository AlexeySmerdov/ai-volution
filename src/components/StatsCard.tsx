// Icons are passed as props, no need to import here

interface StatsCardProps {
  icon: React.ReactNode
  title: string
  value: string | number
  color: 'blue' | 'green' | 'yellow'
}

export default function StatsCard({ icon, title, value, color }: StatsCardProps) {
  const getColorClasses = () => {
    switch (color) {
      case 'blue': return 'text-blue-600'
      case 'green': return 'text-green-600'
      case 'yellow': return 'text-yellow-500'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-100 hover:shadow-sm transition-shadow">
      <div className={`p-2 rounded-lg bg-gray-50 ${getColorClasses()}`}>
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-900">
          {value}
        </div>
        <div className="text-sm text-gray-600">
          {title}
        </div>
      </div>
    </div>
  )
}
