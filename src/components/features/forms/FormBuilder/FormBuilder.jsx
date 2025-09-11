// src/components/features/forms/FormBuilder/FormBuilder.jsx
import { useState, useEffect } from 'react'
import { XMarkIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import { formsAPI } from '../../../../services/api/forms'

const FormBuilder = ({ form, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    sections: [{
      title: '',
      fields: [{
        title: '',
        type: 'text',
        required: false,
        options: [],
        placeholder: ''
      }]
    }]
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [previewData, setPreviewData] = useState({})

  useEffect(() => {
    if (form) {
      setFormData({
        title: form.title || '',
        description: form.description || '',
        sections: form.sections || [{
          title: '',
          fields: [{
            title: '',
            type: 'text',
            required: false,
            options: [],
            placeholder: ''
          }]
        }]
      })
    }
  }, [form])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSectionChange = (sectionIndex, field, value) => {
    const updatedSections = [...formData.sections]
    updatedSections[sectionIndex][field] = value
    setFormData(prev => ({
      ...prev,
      sections: updatedSections
    }))
  }

  const handleFieldChange = (sectionIndex, fieldIndex, field, value) => {
    const updatedSections = [...formData.sections]
    updatedSections[sectionIndex].fields[fieldIndex][field] = value
    setFormData(prev => ({
      ...prev,
      sections: updatedSections
    }))
  }

  const handleOptionChange = (sectionIndex, fieldIndex, optionIndex, value) => {
    const updatedSections = [...formData.sections]
    updatedSections[sectionIndex].fields[fieldIndex].options[optionIndex] = {
      ...updatedSections[sectionIndex].fields[fieldIndex].options[optionIndex],
      value: value,
      label: value
    }
    setFormData(prev => ({
      ...prev,
      sections: updatedSections
    }))
  }

  const addSection = () => {
    setFormData(prev => ({
      ...prev,
      sections: [
        ...prev.sections,
        {
          title: '',
          fields: [{
            title: '',
            type: 'text',
            required: false,
            options: [],
            placeholder: ''
          }]
        }
      ]
    }))
  }

  const removeSection = (sectionIndex) => {
    if (formData.sections.length > 1) {
      setFormData(prev => ({
        ...prev,
        sections: prev.sections.filter((_, index) => index !== sectionIndex)
      }))
    }
  }

  const addField = (sectionIndex) => {
    const updatedSections = [...formData.sections]
    updatedSections[sectionIndex].fields.push({
      title: '',
      type: 'text',
      required: false,
      options: [],
      placeholder: ''
    })
    setFormData(prev => ({
      ...prev,
      sections: updatedSections
    }))
  }

  const removeField = (sectionIndex, fieldIndex) => {
    const updatedSections = [...formData.sections]
    if (updatedSections[sectionIndex].fields.length > 1) {
      updatedSections[sectionIndex].fields = updatedSections[sectionIndex].fields.filter((_, index) => index !== fieldIndex)
      setFormData(prev => ({
        ...prev,
        sections: updatedSections
      }))
    }
  }

  const addOption = (sectionIndex, fieldIndex) => {
    const updatedSections = [...formData.sections]
    updatedSections[sectionIndex].fields[fieldIndex].options.push({
      value: '',
      label: ''
    })
    setFormData(prev => ({
      ...prev,
      sections: updatedSections
    }))
  }

  const removeOption = (sectionIndex, fieldIndex, optionIndex) => {
    const updatedSections = [...formData.sections]
    updatedSections[sectionIndex].fields[fieldIndex].options = updatedSections[sectionIndex].fields[fieldIndex].options.filter((_, index) => index !== optionIndex)
    setFormData(prev => ({
      ...prev,
      sections: updatedSections
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // Validate required fields
      if (!formData.title.trim()) {
        throw new Error('Form title is required')
      }

      if (formData.sections.length === 0) {
        throw new Error('Form must have at least one section')
      }

      for (const section of formData.sections) {
        if (!section.title.trim()) {
          throw new Error('All sections must have a title')
        }
        if (section.fields.length === 0) {
          throw new Error('All sections must have at least one field')
        }
        for (const field of section.fields) {
          if (!field.title.trim()) {
            throw new Error('All fields must have a title')
          }
          if ((field.type === 'select' || field.type === 'radio' || field.type === 'checkbox') && field.options.length === 0) {
            throw new Error('Select, radio, and checkbox fields must have options')
          }
        }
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

  const fieldTypes = [
    { value: 'text', label: 'Text' },
    { value: 'textarea', label: 'Text Area' },
    { value: 'number', label: 'Number' },
    { value: 'email', label: 'Email' },
    { value: 'select', label: 'Dropdown' },
    { value: 'radio', label: 'Radio Buttons' },
    { value: 'checkbox', label: 'Checkboxes' },
    { value: 'date', label: 'Date' }
  ]

  const updatePreview = () => {
    setPreviewData({})
    formData.sections.forEach(section => {
      section.fields.forEach(field => {
        if (field.type === 'checkbox') {
          setPreviewData(prev => ({
            ...prev,
            [field.title]: []
          }))
        } else {
          setPreviewData(prev => ({
            ...prev,
            [field.title]: ''
          }))
        }
      })
    })
  }

  useEffect(() => {
    updatePreview()
  }, [formData])

  const handlePreviewChange = (fieldName, value, isCheckbox = false) => {
    if (isCheckbox) {
      setPreviewData(prev => ({
        ...prev,
        [fieldName]: prev[fieldName].includes(value)
          ? prev[fieldName].filter(v => v !== value)
          : [...prev[fieldName], value]
      }))
    } else {
      setPreviewData(prev => ({
        ...prev,
        [fieldName]: value
      }))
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
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Builder */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white p-4 rounded-lg border">
              <h3 className="text-md font-semibold text-gray-800 mb-3">Form Details</h3>
              
              <div className="space-y-4">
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
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                    placeholder="Enter form description"
                    disabled={isLoading}
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Sections */}
            {formData.sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="bg-white p-4 rounded-lg border">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-md font-semibold text-gray-800">Section {sectionIndex + 1}</h3>
                  <button
                    type="button"
                    onClick={() => removeSection(sectionIndex)}
                    className="text-red-600 hover:text-red-800"
                    disabled={formData.sections.length <= 1}
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Section Title *
                    </label>
                    <input
                      type="text"
                      value={section.title}
                      onChange={(e) => handleSectionChange(sectionIndex, 'title', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                      required
                      placeholder="Enter section title"
                      disabled={isLoading}
                    />
                  </div>

                  {/* Fields */}
                  {section.fields.map((field, fieldIndex) => (
                    <div key={fieldIndex} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-sm font-semibold text-gray-800">Field {fieldIndex + 1}</h4>
                        <button
                          type="button"
                          onClick={() => removeField(sectionIndex, fieldIndex)}
                          className="text-red-600 hover:text-red-800"
                          disabled={section.fields.length <= 1}
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Field Title *
                          </label>
                          <input
                            type="text"
                            value={field.title}
                            onChange={(e) => handleFieldChange(sectionIndex, fieldIndex, 'title', e.target.value)}
                            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                            required
                            placeholder="Enter field title"
                            disabled={isLoading}
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Field Type *
                          </label>
                          <select
                            value={field.type}
                            onChange={(e) => handleFieldChange(sectionIndex, fieldIndex, 'type', e.target.value)}
                            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                            required
                            disabled={isLoading}
                          >
                            {fieldTypes.map(type => (
                              <option key={type.value} value={type.value}>
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id={`required-${sectionIndex}-${fieldIndex}`}
                            checked={field.required}
                            onChange={(e) => handleFieldChange(sectionIndex, fieldIndex, 'required', e.target.checked)}
                            className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76] border-gray-300 rounded"
                            disabled={isLoading}
                          />
                          <label htmlFor={`required-${sectionIndex}-${fieldIndex}`} className="ml-2 block text-sm text-gray-700">
                            Required field
                          </label>
                        </div>
                        
                        {(field.type === 'text' || field.type === 'textarea' || field.type === 'email' || field.type === 'number') && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Placeholder Text
                            </label>
                            <input
                              type="text"
                              value={field.placeholder}
                              onChange={(e) => handleFieldChange(sectionIndex, fieldIndex, 'placeholder', e.target.value)}
                              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                              placeholder="Enter placeholder text"
                              disabled={isLoading}
                            />
                          </div>
                        )}
                        
                        {(field.type === 'select' || field.type === 'radio' || field.type === 'checkbox') && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Options *
                            </label>
                            <div className="space-y-2">
                              {field.options.map((option, optionIndex) => (
                                <div key={optionIndex} className="flex items-center">
                                  <input
                                    type="text"
                                    value={option.value}
                                    onChange={(e) => handleOptionChange(sectionIndex, fieldIndex, optionIndex, e.target.value)}
                                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                                    placeholder="Enter option value"
                                    required
                                    disabled={isLoading}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => removeOption(sectionIndex, fieldIndex, optionIndex)}
                                    className="ml-2 text-red-600 hover:text-red-800"
                                    disabled={field.options.length <= 1}
                                  >
                                    <TrashIcon className="h-4 w-4" />
                                  </button>
                                </div>
                              ))}
                              <button
                                type="button"
                                onClick={() => addOption(sectionIndex, fieldIndex)}
                                className="text-sm text-[#b98f76] hover:text-[#a57d68] flex items-center"
                                disabled={isLoading}
                              >
                                <PlusIcon className="h-4 w-4 mr-1" />
                                Add Option
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={() => addField(sectionIndex)}
                    className="text-sm text-[#b98f76] hover:text-[#a57d68] flex items-center"
                    disabled={isLoading}
                  >
                    <PlusIcon className="h-4 w-4 mr-1" />
                    Add Field
                  </button>
                </div>
              </div>
            ))}
            
            <button
              type="button"
              onClick={addSection}
              className="text-sm text-[#b98f76] hover:text-[#a57d68] flex items-center"
              disabled={isLoading}
            >
              <PlusIcon className="h-4 w-4 mr-1" />
              Add Section
            </button>
            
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

        {/* Form Preview */}
        <div>
          <div className="bg-white p-4 rounded-lg border sticky top-4">
            <h3 className="text-md font-semibold text-gray-800 mb-4">Form Preview</h3>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#b98f76] to-[#a57d68] p-4 text-white rounded-lg">
                <h2 className="text-xl font-semibold">{formData.title || 'Form Title'}</h2>
                {formData.description && (
                  <p className="mt-1 text-blue-100">{formData.description}</p>
                )}
              </div>
              
              {formData.sections.map((section, sectionIndex) => (
                <div key={sectionIndex} className="border rounded-lg p-4">
                  <h3 className="text-lg font-medium text-gray-800 mb-4">
                    {section.title || 'Section Title'}
                  </h3>
                  
                  <div className="space-y-4">
                    {section.fields.map((field, fieldIndex) => (
                      <div key={fieldIndex} className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          {field.title}
                          {field.required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                        
                        {field.type === 'text' && (
                          <input
                            type="text"
                            placeholder={field.placeholder || `Enter ${field.title.toLowerCase()}`}
                            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                            value={previewData[field.title] || ''}
                            onChange={(e) => handlePreviewChange(field.title, e.target.value)}
                          />
                        )}
                        
                        {field.type === 'textarea' && (
                          <textarea
                            placeholder={field.placeholder || `Enter ${field.title.toLowerCase()}`}
                            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                            rows={3}
                            value={previewData[field.title] || ''}
                            onChange={(e) => handlePreviewChange(field.title, e.target.value)}
                          />
                        )}
                        
                        {field.type === 'number' && (
                          <input
                            type="number"
                            placeholder={field.placeholder || `Enter ${field.title.toLowerCase()}`}
                            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                            value={previewData[field.title] || ''}
                            onChange={(e) => handlePreviewChange(field.title, e.target.value)}
                          />
                        )}
                        
                        {field.type === 'email' && (
                          <input
                            type="email"
                            placeholder={field.placeholder || `Enter ${field.title.toLowerCase()}`}
                            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                            value={previewData[field.title] || ''}
                            onChange={(e) => handlePreviewChange(field.title, e.target.value)}
                          />
                        )}
                        
                        {field.type === 'date' && (
                          <input
                            type="date"
                            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                            value={previewData[field.title] || ''}
                            onChange={(e) => handlePreviewChange(field.title, e.target.value)}
                          />
                        )}
                        
                        {field.type === 'select' && (
                          <select
                            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                            value={previewData[field.title] || ''}
                            onChange={(e) => handlePreviewChange(field.title, e.target.value)}
                          >
                            <option value="">Select an option</option>
                            {field.options.map((option, optionIndex) => (
                              <option key={optionIndex} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        )}
                        
                        {field.type === 'radio' && (
                          <div className="space-y-2">
                            {field.options.map((option, optionIndex) => (
                              <div key={optionIndex} className="flex items-center">
                                <input
                                  type="radio"
                                  id={`radio-${sectionIndex}-${fieldIndex}-${optionIndex}`}
                                  name={`radio-${sectionIndex}-${fieldIndex}`}
                                  value={option.value}
                                  checked={previewData[field.title] === option.value}
                                  onChange={(e) => handlePreviewChange(field.title, e.target.value)}
                                  className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76] border-gray-300"
                                />
                                <label htmlFor={`radio-${sectionIndex}-${fieldIndex}-${optionIndex}`} className="ml-2 block text-sm text-gray-700">
                                  {option.label}
                                </label>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {field.type === 'checkbox' && (
                          <div className="space-y-2">
                            {field.options.map((option, optionIndex) => (
                              <div key={optionIndex} className="flex items-center">
                                <input
                                  type="checkbox"
                                  id={`checkbox-${sectionIndex}-${fieldIndex}-${optionIndex}`}
                                  value={option.value}
                                  checked={previewData[field.title]?.includes(option.value) || false}
                                  onChange={(e) => handlePreviewChange(field.title, e.target.value, true)}
                                  className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76] border-gray-300 rounded"
                                />
                                <label htmlFor={`checkbox-${sectionIndex}-${fieldIndex}-${optionIndex}`} className="ml-2 block text-sm text-gray-700">
                                  {option.label}
                                </label>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              <button
                type="button"
                className="w-full px-4 py-2 bg-[#b98f76] text-white rounded-lg hover:bg-[#a57d68]"
              >
                Submit Form
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FormBuilder