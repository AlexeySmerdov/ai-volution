import {
  CodeBracketIcon,
  PaintBrushIcon,
  ChartBarIcon,
  ServerStackIcon,
  BuildingOfficeIcon,
  CogIcon
} from '@heroicons/react/24/outline'

interface CategoryCardProps {
  name: string
  icon: string
  count: number
  color: 'blue' | 'purple' | 'green' | 'orange' | 'red' | 'indigo'
}

export default function CategoryCard({ name, icon, count, color }: CategoryCardProps) {
  const getColorClasses = () => {
    switch (color) {
      case 'blue': return { bg: 'bg-blue-100', text: 'text-blue-600' }
      case 'purple': return { bg: 'bg-purple-100', text: 'text-purple-600' }
      case 'green': return { bg: 'bg-green-100', text: 'text-green-600' }
      case 'orange': return { bg: 'bg-orange-100', text: 'text-orange-600' }
      case 'red': return { bg: 'bg-red-100', text: 'text-red-600' }
      case 'indigo': return { bg: 'bg-indigo-100', text: 'text-indigo-600' }
      default: return { bg: 'bg-gray-100', text: 'text-gray-600' }
    }
  }

  const getIcon = (iconName: string) => {
    const colorClasses = getColorClasses()
    const iconClass = `w-6 h-6 ${colorClasses.text}`
    
    switch (iconName) {
      case '💻': return <CodeBracketIcon className={iconClass} />
      case '🎨': return <PaintBrushIcon className={iconClass} />
      case '📈': return <ChartBarIcon className={iconClass} />
      case '📊': return <ServerStackIcon className={iconClass} />
      case '💼': return <BuildingOfficeIcon className={iconClass} />
      case '⚙️': return <CogIcon className={iconClass} />
      default: return <CodeBracketIcon className={iconClass} />
    }
  }

  const colorClasses = getColorClasses()
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow cursor-pointer">
      <div className={`w-12 h-12 ${colorClasses.bg} rounded-lg flex items-center justify-center mb-4`}>
        {getIcon(icon)}
      </div>
      <h3 className="text-base font-semibold text-gray-900 mb-1 text-center">
        {name}
      </h3>
      <p className="text-sm text-gray-500">
        {count} курс{count > 4 ? 'ов' : count > 1 ? 'а' : ''}
      </p>
    </div>
  )
}
