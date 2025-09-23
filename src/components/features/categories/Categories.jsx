// src/components/features/categories/Categories.jsx
import { useState } from 'react'
import CategoryList from './CategoryList/CategoryList.jsx'
import CategoryForm from './CategoryForm/CategoryForm.jsx'
import { PlusIcon } from '@heroicons/react/24/outline'

const Categories = () => {
  const [activeTab, setActiveTab] = useState('list')
  const [editingCategory, setEditingCategory] = useState(null)

  const handleEditCategory = (category) => {
    setEditingCategory(category)
    setActiveTab('form')
  }

  const handleCancel = () => {
    setEditingCategory(null)
    setActiveTab('list')
  }

  const handleSuccess = () => {
    setEditingCategory(null)
    setActiveTab('list')
  }

  const handleAddCategory = () => {
    setEditingCategory(null)
    setActiveTab('form')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Categories Management</h1>
        {activeTab === 'list' && (
          <button 
            onClick={handleAddCategory}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-btn-primary-dark flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-1" />
            Add Category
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
              Category List
            </button>
            {activeTab === 'form' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'form' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {editingCategory ? 'Edit Category' : 'Add Category'}
              </button>
            )}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'list' && (
            <CategoryList 
              onEditCategory={handleEditCategory}
              onAddCategory={handleAddCategory}
            />
          )}
          {activeTab === 'form' && (
            <CategoryForm 
              category={editingCategory} 
              onCancel={handleCancel}
              onSuccess={handleSuccess}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default Categories