// src/components/features/forms/Forms.jsx (updated)
import { useState } from 'react'
import FormList from './FormList/FormList.jsx'
import FormDetails from './FormDetails/FormDetails'
import FormCreate from './FormCreate/FormCreate'
import { PlusIcon } from '@heroicons/react/24/outline'

const Forms = () => {
  const [activeTab, setActiveTab] = useState('list')
  const [editingForm, setEditingForm] = useState(null)
  const [selectedFormId, setSelectedFormId] = useState(null)

  const handleEditForm = (form) => {
    setEditingForm(form)
    setActiveTab('create')
  }

  const handleViewDetails = (formId) => {
    setSelectedFormId(formId)
    setActiveTab('details')
  }

  const handleCancel = () => {
    setEditingForm(null)
    setSelectedFormId(null)
    setActiveTab('list')
  }

  const handleSuccess = () => {
    setEditingForm(null)
    setSelectedFormId(null)
    setActiveTab('list')
  }

  const handleAddForm = () => {
    setEditingForm(null)
    setActiveTab('create')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Forms Management</h1>
        {activeTab === 'list' && (
          <button 
            onClick={handleAddForm}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover flex items-center cursor-pointer"
          >
            <PlusIcon className="h-5 w-5 mr-1" />
            Add Form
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
            {activeTab === 'create' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'create' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {editingForm ? 'Edit Form' : 'Create Form'}
              </button>
            )}
            {activeTab === 'details' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'details' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Form Details
              </button>
            )}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'list' && (
            <FormList 
              onEditForm={handleEditForm}
              onViewDetails={handleViewDetails}
              onAddForm={handleAddForm}
            />
          )}
          {activeTab === 'create' && (
            <FormCreate 
              form={editingForm}
              onCancel={handleCancel}
              onSuccess={handleSuccess}
            />
          )}
          {activeTab === 'details' && (
            <FormDetails 
              formId={selectedFormId}
              onBack={handleCancel}
              onEditForm={handleEditForm}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default Forms