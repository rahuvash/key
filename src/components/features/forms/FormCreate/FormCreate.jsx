// src/components/features/forms/FormCreate/FormCreate.jsx
import { useState } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { formsAPI } from '../../../../services/api/forms'
import { formCategories } from '../../../../utils/fieldTypes'
import FormField from '../FormField/FormField'

const FormCreate = ({ form, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Visa Application',
    status: 'draft',
    isPublic: false,
    fields: []
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useState(() => {
    if (form) {
      setFormData({
        title: form.title || '',
        description: form.description || '',
        category: form.category || 'Visa Application',
        status: form.status || 'draft',
        isPublic: form.isPublic || false,
        fields: form.fields || []
      })
    }
  }, [form])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    setError('')
  }

  const handleAddField = () => {
    const newField = {
      type: 'text',
      label: '',
      name: '',
      placeholder: '',
      required: false,
      options: [],
      validation: {},
      order: formData.fields.length + 1
    }
    setFormData(prev => ({
      ...prev,
      fields: [...prev.fields, newField]
    }))
  }

  const handleUpdateField = (index, updatedField) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.map((field, i) => i === index ? updatedField : field)
    }))
  }

  const handleRemoveField = (index) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.filter((_, i) => i !== index)
    }))
  }

  const handleMoveField = (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= formData.fields.length) return
    
    const newFields = [...formData.fields]
    const [movedField] = newFields.splice(fromIndex, 1)
    newFields.splice(toIndex, 0, movedField)
    
    setFormData(prev => ({
      ...prev,
      fields: newFields
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // Validate form data
      if (!formData.title.trim()) {
        throw new Error('Form title is required')
      }

      if (formData.fields.length === 0) {
        throw new Error('Form must have at least one field')
      }

      // Validate all fields
      const fieldErrors = []
      formData.fields.forEach((field, index) => {
        if (!field.label.trim()) {
          fieldErrors.push(`Field ${index + 1}: Label is required`)
        }
        if (!field.name.trim()) {
          fieldErrors.push(`Field ${index + 1}: Name is required`)
        }
        if (!/^[a-zA-Z0-9_-]+$/.test(field.name)) {
          fieldErrors.push(`Field ${index + 1}: Name can only contain letters, numbers, underscores, and hyphens`)
        }
        
        // Check for duplicate field names
        const duplicateCount = formData.fields.filter(f => f.name === field.name).length
        if (duplicateCount > 1) {
          fieldErrors.push(`Field name "${field.name}" is used multiple times`)
        }

        // Validate options for field types that require them
        if (['select', 'radio', 'checkbox'].includes(field.type) && (!field.options || field.options.length === 0)) {
          fieldErrors.push(`Field ${index + 1}: Options are required for this field type`)
        }

        // Validate option values
        if (field.options) {
          field.options.forEach((option, optIndex) => {
            if (!option.label.trim()) {
              fieldErrors.push(`Field ${index + 1}, Option ${optIndex + 1}: Label is required`)
            }
            if (!option.value.trim()) {
              fieldErrors.push(`Field ${index + 1}, Option ${optIndex + 1}: Value is required`)
            }
          })
        }
      })

      if (fieldErrors.length > 0) {
        throw new Error(fieldErrors.join('\n'))
      }

      if (form) {
        // Update existing form
        await formsAPI.updateForm(form._id, formData)
      } else {
        // Create new form
        await formsAPI.createForm(formData)
      }

      onSuccess()
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to save form')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {form ? 'Edit Form' : 'Create New Form'}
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
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 whitespace-pre-wrap">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Form Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              required
              placeholder="Enter form title"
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
              placeholder="Enter form description"
              disabled={isLoading}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                required
                disabled={isLoading}
              >
                {formCategories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status *
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                required
                disabled={isLoading}
              >
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                name="isPublic"
                id="isPublic"
                checked={formData.isPublic}
                onChange={handleChange}
                className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76] border-gray-300 rounded"
                disabled={isLoading}
              />
              <label htmlFor="isPublic" className="ml-2 block text-sm text-gray-900">
                Public Form
              </label>
            </div>
          </div>
        </div>

        {/* Fields Section */}
        <div className="border-t pt-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Form Fields</h3>
            <button
              type="button"
              onClick={handleAddField}
              className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68] flex items-center"
              disabled={isLoading}
            >
              Add Field
            </button>
          </div>

          {formData.fields.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500">No fields added yet. Add your first field to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.fields.map((field, index) => (
                <FormField
                  key={index}
                  field={field}
                  index={index}
                  totalFields={formData.fields.length}
                  onUpdate={handleUpdateField}
                  onRemove={handleRemoveField}
                  onMove={handleMoveField}
                />
              ))}
            </div>
          )}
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
            {isLoading ? 'Saving...' : (form ? 'Update Form' : 'Create Form')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default FormCreate