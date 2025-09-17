// src/components/layout/Sidebar/Sidebar.jsx (updated)
import {
  ChartBarIcon,
  UsersIcon,
  QuestionMarkCircleIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  ClipboardDocumentCheckIcon,
  ChartPieIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline'

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <ChartBarIcon className="w-5 h-5" /> },
    { type: 'separator', label: 'Clients' },
    { id: 'clients', label: 'Clients', icon: <UsersIcon className="w-5 h-5" /> },
    { type: 'separator', label: 'Online Test' },
    { id: 'questions', label: 'Questions', icon: <QuestionMarkCircleIcon className="w-5 h-5" /> },
    { id: 'online-tests', label: 'Online Tests', icon: <ClipboardDocumentCheckIcon className="w-5 h-5" /> },
    { id: 'programs', label: 'Programs', icon: <ClipboardDocumentListIcon className="w-5 h-5" /> },
    { type: 'separator', label: 'Content' },
    { id: 'forms', label: 'Forms', icon: <DocumentTextIcon className="w-5 h-5" /> },
    // { id: 'reports', label: 'Reports', icon: <ChartPieIcon className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Cog6ToothIcon className="w-5 h-5" /> },
  ]

  return (
    <div className="w-64 bg-gray-900 text-white shadow-md">
      <div className="p-4 border-b border-gray-800 flex items-center">
        <img 
          src="https://keybridgeadv.com/wp-content/uploads/2025/04/key_logo_01.svg" 
          alt="KeyBridge Logo" 
          className="h-8 mr-2"
        />
        <h1 className="text-xl font-bold">KeyBridge</h1>
      </div>
      <nav className="p-4">
        <ul>
          {menuItems.map((item, index) => (
            <li key={index}>
              {item.type === 'separator' ? (
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mt-4 mb-2 px-2">
                  {item.label}
                </div>
              ) : (
                <button
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center w-full p-3 rounded-lg ${currentPage === item.id ? 'bg-[#b98f76] text-white' : 'text-gray-300 hover:bg-gray-800'}`}
                >
                  <span className="mr-3">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar