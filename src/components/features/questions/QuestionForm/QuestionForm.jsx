// src/components/features/questions/QuestionForm/QuestionForm.jsx (updated)
import { useState, useEffect } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { questionsAPI } from '../../../../services/api/questions'

const QuestionForm = ({ question, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    type: 'text',
    options: '',
    isRequired: false
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (question) {
      setFormData({
        title: question.title || '',
        description: question.description || '',
        category: question.category || 'General',
        type: question.type || 'text',
        options: question.options ? question.options.join(', ') : '',
        isRequired: question.isRequired || false
      })
    }
  }, [question])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // Validate required fields
      if (!formData.title.trim()) {
        throw new Error('Question title is required')
      }

      // Validate options for certain question types
      if (['radio', 'checkbox', 'select'].includes(formData.type) && !formData.options.trim()) {
        throw new Error('Options are required for this question type')
      }

      const questionData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        type: formData.type,
        isRequired: formData.isRequired
      }

      // Add options only for relevant question types
      if (['radio', 'checkbox', 'select'].includes(formData.type)) {
        questionData.options = formData.options
      }

      if (question) {
        // Update existing question
        await questionsAPI.updateQuestion(question._id, questionData)
      } else {
        // Create new question
        await questionsAPI.createQuestion(questionData)
      }

      onSuccess()
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to save question')
    } finally {
      setIsLoading(false)
    }
  }

  const questionTypes = [
    { value: 'text', label: 'Text Input' },
    { value: 'textarea', label: 'Text Area' },
    { value: 'radio', label: 'Single Choice (Radio)' },
    { value: 'checkbox', label: 'Multiple Choice (Checkbox)' },
    { value: 'select', label: 'Dropdown' },
    { value: 'email', label: 'Email' },
    { value: 'date', label: 'Date' },
    { value: 'number', label: 'Number' },
    { value: 'file', label: 'File Upload' }
  ]

  const categories = [
    'General',
    'Personal',
    'Education',
    'Work',
    'Visa',
    'Travel',
    'Financial'
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {question ? 'Edit Question' : 'Create New Question'}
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
              Question Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              required
              placeholder="Enter question text"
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
              placeholder="Enter question description (optional)"
              disabled={isLoading}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Question Type *
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                required
                disabled={isLoading}
              >
                {questionTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          {(formData.type === 'radio' || formData.type === 'checkbox' || formData.type === 'select') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Options (comma separated) *
              </label>
              <input
                type="text"
                name="options"
                value={formData.options}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                placeholder="Option 1, Option 2, Option 3"
                disabled={isLoading}
              />
              <p className="text-xs text-gray-500 mt-1">
                Separate options with commas. Example: "Yes, No, Maybe"
              </p>
            </div>
          )}
          
          <div className="flex items-center">
            <input
              type="checkbox"
              name="isRequired"
              id="isRequired"
              checked={formData.isRequired}
              onChange={handleChange}
              className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76] border-gray-300 rounded"
              disabled={isLoading}
            />
            <label htmlFor="isRequired" className="ml-2 block text-sm text-gray-900">
              Required question
            </label>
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
            {isLoading ? 'Saving...' : (question ? 'Update Question' : 'Create Question')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default QuestionForm