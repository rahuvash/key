// src/components/features/programs/Programs.jsx
import { useState } from 'react'
import ProgramList from './ProgramList/ProgramList'
import ProgramForm from './ProgramForm/ProgramForm'
import { PlusIcon } from '@heroicons/react/24/outline'

const Programs = () => {
  const [activeTab, setActiveTab] = useState('list')
  const [editingProgram, setEditingProgram] = useState(null)

  const handleEditProgram = (program) => {
    setEditingProgram(program)
    setActiveTab('form')
  }

  const handleCancel = () => {
    setEditingProgram(null)
    setActiveTab('list')
  }

  const handleSuccess = () => {
    setEditingProgram(null)
    setActiveTab('list')
  }

  const handleAddProgram = () => {
    setEditingProgram(null)
    setActiveTab('form')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Programs Management</h1>
        {activeTab === 'list' && (
          <button 
            onClick={handleAddProgram}
            className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68] flex items-center transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-1" />
            Add Program
          </button>
        )}
      </div>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="border-b">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('list')}
              className={`px-6 py-3 text-sm font-medium ${activeTab === 'list' ? 'border-b-2 border-[#b98f76] text-[#b98f76]' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Program List
            </button>
            {activeTab === 'form' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'form' ? 'border-b-2 border-[#b98f76] text-[#b98f76]' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {editingProgram ? 'Edit Program' : 'Add Program'}
              </button>
            )}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'list' && (
            <ProgramList 
              onEditProgram={handleEditProgram}
              onAddProgram={handleAddProgram}
            />
          )}
          {activeTab === 'form' && (
            <ProgramForm 
              program={editingProgram} 
              onCancel={handleCancel}
              onSuccess={handleSuccess}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default Programs