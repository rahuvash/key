// src/components/features/onlineTests/TestForm/TestForm.jsx
import { useState, useEffect } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { onlineTestsAPI } from '../../../../services/api/onlineTests'
import { clientsAPI } from '../../../../services/api/clients'
import { questionsAPI } from '../../../../services/api/questions'

const TestForm = ({ test, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    client: '',
    questions: [],
    expiryDate: '',
    timeLimit: 0,
    passingThreshold: 70,
    showResults: false
  })
  const [clients, setClients] = useState([])
  const [availableQuestions, setAvailableQuestions] = useState([])
  const [filteredQuestions, setFilteredQuestions] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchClients()
    fetchQuestions()
  }, [])

  useEffect(() => {
    if (test) {
      setFormData({
        title: test.title || '',
        description: test.description || '',
        client: test.client?._id || '',
        questions: test.questions || [],
        expiryDate: test.expiryDate ? new Date(test.expiryDate).toISOString().split('T')[0] : '',
        timeLimit: test.timeLimit || 0,
        passingThreshold: test.passingThreshold || 70,
        showResults: test.showResults || false
      })
    }
  }, [test])

  useEffect(() => {
    filterQuestions()
  }, [availableQuestions, selectedCategory, searchTerm])

  const fetchClients = async () => {
    try {
      const response = await clientsAPI.getClients({ limit: 100, status: 'Active' })
      setClients(response.data.data)
    } catch (err) {
      setError('Failed to fetch clients')
      console.error('Error fetching clients:', err)
    }
  }

  const fetchQuestions = async () => {
    try {
      const response = await questionsAPI.getQuestions({ limit: 100, isActive: true })
      setAvailableQuestions(response.data.data)
    } catch (err) {
      setError('Failed to fetch questions')
      console.error('Error fetching questions:', err)
    }
  }

  const filterQuestions = () => {
    let filtered = availableQuestions
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(q => q.category === selectedCategory)
    }
    
    if (searchTerm) {
      filtered = filtered.filter(q => 
        q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    setFilteredQuestions(filtered)
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    setError('')
  }

  const handleAddQuestion = (question) => {
    if (!formData.questions.find(q => q.question === question._id)) {
      setFormData(prev => ({
        ...prev,
        questions: [...prev.questions, {
          question: question._id,
          points: question.points || 1
        }]
      }))
    }
  }

  const handleRemoveQuestion = (questionId) => {
    setFormData(prev => ({
      ...prev,
      questions: prev.questions.filter(q => q.question !== questionId)
    }))
  }

  const handleUpdatePoints = (questionId, points) => {
    setFormData(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.question === questionId ? { ...q, points: parseInt(points) || 1 } : q
      )
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      if (!formData.title.trim()) {
        throw new Error('Test title is required')
      }

      if (!formData.client) {
        throw new Error('Client selection is required')
      }

      if (formData.questions.length === 0) {
        throw new Error('At least one question is required')
      }

      if (!formData.expiryDate) {
        throw new Error('Expiry date is required')
      }

      const testData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        client: formData.client,
        questions: formData.questions,
        expiryDate: formData.expiryDate,
        timeLimit: parseInt(formData.timeLimit) || 0,
        passingThreshold: parseInt(formData.passingThreshold) || 70,
        showResults: formData.showResults
      }

      if (test) {
        await onlineTestsAPI.updateTest(test._id, testData)
      } else {
        await onlineTestsAPI.createTest(testData)
      }

      onSuccess()
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to save test')
    } finally {
      setIsLoading(false)
    }
  }

  const categories = ['All', 'General', 'Healthcare', 'Education', 'Work', 'Technical', 'Safety', 'Compliance']

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {test ? 'Edit Test' : 'Create New Test'}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Test Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              required
              placeholder="Enter test title"
              disabled={isLoading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Client *
            </label>
            <select
              name="client"
              value={formData.client}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              required
              disabled={isLoading}
            >
              <option value="">Select a client</option>
              {clients.map(client => (
                <option key={client._id} value={client._id}>
                  {client.name} - {client.email}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expiry Date *
            </label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              required
              disabled={isLoading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Time Limit (minutes)
            </label>
            <input
              type="number"
              name="timeLimit"
              value={formData.timeLimit}
              onChange={handleChange}
              min="0"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              placeholder="0 for no time limit"
              disabled={isLoading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Passing Threshold (%)
            </label>
            <input
              type="number"
              name="passingThreshold"
              value={formData.passingThreshold}
              onChange={handleChange}
              min="0"
              max="100"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              disabled={isLoading}
            />
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              name="showResults"
              id="showResults"
              checked={formData.showResults}
              onChange={handleChange}
              className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76] border-gray-300 rounded"
              disabled={isLoading}
            />
            <label htmlFor="showResults" className="ml-2 block text-sm text-gray-900">
              Show results to client after completion
            </label>
          </div>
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
            placeholder="Enter test description"
            disabled={isLoading}
          />
        </div>
        
        {/* Selected Questions */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Selected Questions ({formData.questions.length})</h3>
          
          {formData.questions.length === 0 ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800">
              No questions selected. Please add questions from the list below.
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-4">
              {formData.questions.map((item, index) => {
                const question = availableQuestions.find(q => q._id === item.question)
                return question ? (
                  <div key={item.question} className="bg-white p-3 rounded-lg mb-2 flex justify-between items-center">
                    <div className="flex-1">
                      <div className="font-medium">{question.title}</div>
                      <div className="text-sm text-gray-500">{question.category} • {question.type}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        min="1"
                        value={item.points}
                        onChange={(e) => handleUpdatePoints(item.question, e.target.value)}
                        className="w-16 p-1 border rounded text-center"
                        placeholder="Points"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(item.question)}
                        className="text-red-600 hover:text-red-900 p-1"
                        disabled={isLoading}
                      >
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : null
              })}
            </div>
          )}
        </div>
        
        {/* Available Questions */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Available Questions</h3>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            
            {/* Search Input */}
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] flex-1"
            />
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
            {filteredQuestions.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                No questions found. {availableQuestions.length === 0 ? 'Create some questions first.' : 'Try a different search or category.'}
              </div>
            ) : (
              filteredQuestions.map(question => (
                <div key={question._id} className="bg-white p-3 rounded-lg mb-2 flex justify-between items-center">
                  <div className="flex-1">
                    <div className="font-medium">{question.title}</div>
                    <div className="text-sm text-gray-500">
                      {question.category} • {question.type} • {question.points || 1} point{question.points !== 1 ? 's' : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddQuestion(question)}
                    className="bg-[#b98f76] text-white px-3 py-1 rounded-lg hover:bg-[#a57d68] disabled:opacity-50"
                    disabled={isLoading || formData.questions.find(q => q.question === question._id)}
                  >
                    Add
                  </button>
                </div>
              ))
            )}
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
            {isLoading ? 'Saving...' : (test ? 'Update Test' : 'Create Test')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default TestForm