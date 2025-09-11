// src/components/features/forms/Forms.jsx
import { useState } from 'react'
import FormList from './FormList/FormList'
import FormBuilder from './FormBuilder/FormBuilder'
import { PlusIcon } from '@heroicons/react/24/outline'

const Forms = () => {
  const [activeTab, setActiveTab] = useState('list')
  const [editingForm, setEditingForm] = useState(null)

  const handleEditForm = (form) => {
    setEditingForm(form)
    setActiveTab('builder')
  }

  const handleCancelEdit = () => {
    setEditingForm(null)
    setActiveTab('list')
  }

  const handleSuccess = () => {
    setEditingForm(null)
    setActiveTab('list')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Forms</h1>
        {activeTab === 'list' && (
          <button 
            onClick={() => setActiveTab('builder')}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-1" />
            Create New Form
          </button>
        )}
      </div>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="border-b">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('list')}
              className={`px-6 py-3 text-sm font-medium ${activeTab === 'list' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Form List
            </button>
            {activeTab === 'builder' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'builder' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {editingForm ? 'Edit Form' : 'Create Form'}
              </button>
            )}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'list' && (
            <FormList 
              onEditForm={handleEditForm}
            />
          )}
          {activeTab === 'builder' && (
            <FormBuilder 
              form={editingForm} 
              onCancel={handleCancelEdit}
              onSuccess={handleSuccess}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default Forms