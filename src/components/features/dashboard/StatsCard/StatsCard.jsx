// src/components/features/dashboard/StatsCard/StatsCard.jsx (updated)
import { 
  UsersIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  TicketIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline'

const StatsCard = ({ title, value, color, icon }) => {
  const getIcon = (iconName, iconColor) => {
    let IconComponent;
    switch(iconName) {
      case 'clients':
        IconComponent = UsersIcon;
        break;
      case 'questions':
        IconComponent = QuestionMarkCircleIcon;
        break;
      case 'forms':
        IconComponent = DocumentTextIcon;
        break;
      case 'tickets':
        IconComponent = TicketIcon;
        break;
      case 'progress':
        IconComponent = ArrowTrendingUpIcon;
        break;
      default:
        IconComponent = ChartBarIcon;
    }
    
    return <IconComponent className={`h-8 w-8 ${iconColor}`} />;
  }
  
  const cardClasses = {
    purple: "bg-[#F3E8FF] border border-purple-200",
    blue: "bg-[#E6F4FF] border border-blue-200",
    green: "bg-[#EBF7E9] border border-green-200",
    red: "bg-[#FDEBEB] border border-red-200",
    yellow: "bg-[#FFFCE8] border border-yellow-200"
  };

  const iconClasses = {
    purple: "text-purple-600",
    blue: "text-blue-600",
    green: "text-green-600",
    red: "text-red-600",
    yellow: "text-yellow-600"
  };

  return (
    <div className={`rounded-lg p-6 flex flex-col justify-between ${cardClasses[color]}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 rounded-full">
          {getIcon(icon, iconClasses[color])}
        </div>
        <div className="flex items-center justify-end w-full">
          <div className="w-12 h-12 relative">
            <div className={`absolute top-0 right-0 h-full w-2 rounded-full bg-gradient-to-t from-gray-200 to-transparent opacity-50`}></div>
            <div className={`absolute top-0 right-3 h-full w-1 rounded-full bg-gradient-to-t from-gray-200 to-transparent opacity-50`}></div>
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-4xl font-semibold text-gray-800">{value}</h3>
        <p className="text-gray-500 text-sm mt-2">{title}</p>
      </div>
    </div>
  )
}

export default StatsCard;