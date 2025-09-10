// src/components/layout/Header/Header.jsx
import { BellIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-b-[#A4A4A4]">
      <div className="flex items-center justify-between p-4">
        <div>
          <h2 className="text-xl font-semibold text-[#b98f76]">Admin Panel</h2>
        </div>
        <div className="flex items-center">
          <div className="relative mr-4">
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          <button className="p-2 rounded-full hover:bg-gray-100 mr-2">
            <BellIcon className="h-6 w-6 text-gray-600" />
          </button>
          <div className="w-10 h-10 rounded-full bg-[#b98f76] flex items-center justify-center text-white font-medium">
            A
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header