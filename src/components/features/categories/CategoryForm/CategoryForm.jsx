// src/components/features/categories/CategoryForm/CategoryForm.jsx
import { useState, useEffect } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { categoriesAPI } from '../../../../services/api/categories'

const CategoryForm = ({ category, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (category) {
      setFormData({
        title: category.title || '',
        description: category.description || ''
      })
    }
  }, [category])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      if (!formData.title.trim()) {
        throw new Error('Category title is required')
      }

      if (category) {
        await categoriesAPI.updateCategory(category._id, formData)
      } else {
        await categoriesAPI.createCategory(formData)
      }

      onSuccess()
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to save category')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {category ? 'Edit Category' : 'Create New Category'}
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700"
          disabled={isLoading}
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              required
              placeholder="Enter category title"
              disabled={isLoading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              placeholder="Enter category description"
              disabled={isLoading}
            />
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-[#b98f76] text-white rounded-lg hover:bg-[#a57d68] disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : (category ? 'Update Category' : 'Create Category')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CategoryForm