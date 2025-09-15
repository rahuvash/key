// src/components/layout/Layout.jsx
import { useState } from 'react'
import Header from './header/Header'
import Sidebar from './sidebar/Sidebar'

const Layout = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [selectedUserId, setSelectedUserId] = useState(null)

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {typeof children === 'function' 
            ? children({ 
                currentPage, 
                setCurrentPage, 
                selectedUserId, 
                setSelectedUserId 
              })
            : children
          }
        </main>
      </div>
    </div>
  )
}

export default Layout