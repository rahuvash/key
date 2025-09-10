// src/components/features/dashboard/StatsCard/StatsCard.jsx (updated)
import { 
  ArrowUpIcon, 
  ArrowDownIcon,
  UsersIcon,
  DocumentTextIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

const StatsCard = ({ title, value, change, changePositive, icon }) => {
  const getIcon = () => {
    switch(icon) {
      case 'users':
        return <UsersIcon className="h-6 w-6 text-blue-500" />
      case 'documents':
        return <DocumentTextIcon className="h-6 w-6 text-green-500" />
      case 'programs':
        return <ClipboardDocumentListIcon className="h-6 w-6 text-purple-500" />
      case 'revenue':
        return <ChartBarIcon className="h-6 w-6 text-[#b98f76]" />
      default:
        return <ChartBarIcon className="h-6 w-6 text-gray-500" />
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-gray-600 text-sm mb-2">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
        <div className="p-2 bg-gray-100 rounded-lg">
          {getIcon()}
        </div>
      </div>
      {change && (
        <div className={`flex items-center text-sm ${changePositive ? 'text-green-600' : 'text-red-600'}`}>
          {changePositive ? (
            <ArrowUpIcon className="h-4 w-4 mr-1" />
          ) : (
            <ArrowDownIcon className="h-4 w-4 mr-1" />
          )}
          <span>{change} This Year</span>
        </div>
      )}
    </div>
  )
}

export default StatsCard