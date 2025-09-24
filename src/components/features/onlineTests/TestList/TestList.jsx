// src/components/features/onlineTests/TestList/TestList.jsx
import { useState, useEffect } from 'react'
import { onlineTestsAPI } from '../../../../services/api/onlineTests'
import { 
  PencilIcon, 
  TrashIcon, 
  EyeIcon,
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
  DocumentCheckIcon,
  DocumentIcon,
  FunnelIcon,
  PhotoIcon,
  VideoCameraIcon
} from '@heroicons/react/24/outline'

const TestList = ({ onEditTest, onViewResults }) => {
  const [tests, setTests] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [questionTypeFilter, setQuestionTypeFilter] = useState('All')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  })
  const [showFilters, setShowFilters] = useState(false)

  const statusOptions = ['All', 'Not Submitted', 'Submitted', 'Passed', 'Failed', 'Active', 'Expired']
  
  const questionTypeOptions = [
    { value: 'All', label: 'All Question Types' },
    { value: 'mcq', label: 'MCQ Only' },
    { value: 'image-test', label: 'Image Test Only' },
    { value: 'video-test', label: 'Video Test Only' },
    { value: 'mixed', label: 'Mixed Types' }
  ]

  useEffect(() => {
    fetchTests()
  }, [pagination.page, statusFilter, questionTypeFilter])

  const fetchTests = async () => {
    try {
      setIsLoading(true)
      const params = {
        page: pagination.page,
        limit: pagination.limit
      }
      
      if (searchTerm) {
        params.search = searchTerm
      }
      
      if (statusFilter && statusFilter !== 'All') {
        params.status = statusFilter
      }
      
      if (questionTypeFilter && questionTypeFilter !== 'All') {
        params.questionType = questionTypeFilter
      }
      
      const response = await onlineTestsAPI.getTests(params)
      setTests(response.data.data)
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination.total,
        pages: response.data.pagination.pages
      }))
    } catch (err) {
      setError('Failed to fetch tests')
      console.error('Error fetching tests:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter') {
      fetchTests()
    }
  }

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleQuestionTypeFilterChange = (type) => {
    setQuestionTypeFilter(type)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const clearAllFilters = () => {
    setSearchTerm('')
    setStatusFilter('All')
    setQuestionTypeFilter('All')
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleDeleteTest = async (id) => {
    if (window.confirm('Are you sure you want to delete this test?')) {
      try {
        await onlineTestsAPI.deleteTest(id)
        fetchTests()
      } catch (err) {
        setError('Failed to delete test')
        console.error('Error deleting test:', err)
      }
    }
  }

  const handleSendReminder = async (test) => {
    try {
      await onlineTestsAPI.sendTestReminder(test._id);
      alert(`Reminder sent to ${test.client.email}`);
    } catch (err) {
      setError('Failed to send reminder');
      console.error('Error sending reminder:', err);
    }
  }

  const getStatus = (test) => {
    const now = new Date()
    const expiryDate = new Date(test.expiryDate)
    
    if (expiryDate < now) return 'Expired'
    if (test.isActive) return 'Active'
    if (!test.isActive) return 'Inactive'
    return 'Upcoming'
  }

  const getSubmissionStatus = (test) => {
    if (!test.latestResult) return 'Not Submitted'
    return test.latestResult.passed ? 'Passed' : 'Failed'
  }

  const getQuestionTypes = (test) => {
    if (!test.questions || test.questions.length === 0) return []
    
    const types = new Set()
    test.questions.forEach(q => {
      if (q.question && q.question.type) {
        types.add(q.question.type)
      }
    })
    
    return Array.from(types)
  }

  const getQuestionTypeBadge = (test) => {
    const types = getQuestionTypes(test)
    
    if (types.length === 0) {
      return <span className="text-xs text-gray-500">No questions</span>
    }
    
    if (types.length === 1) {
      const type = types[0]
      return (
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
          type === 'mcq' ? 'bg-blue-100 text-blue-800' :
          type === 'image-test' ? 'bg-green-100 text-green-800' :
          'bg-purple-100 text-purple-800'
        }`}>
          {type === 'mcq' ? 'MCQ' : type === 'image-test' ? 'Image' : 'Video'}
        </span>
      )
    }
    
    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
        Mixed ({types.length} types)
      </span>
    )
  }

  const getStatusBadgeColor = (status) => {
    const colors = {
      Active: 'bg-blue-100 text-blue-800',
      Expired: 'bg-gray-100 text-gray-800',
      Upcoming: 'bg-yellow-100 text-yellow-800',
      'Not Submitted': 'bg-gray-100 text-gray-800',
      Submitted: 'bg-orange-100 text-orange-800',
      Passed: 'bg-green-100 text-green-800',
      Failed: 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status) => {
    const icons = {
      'Not Submitted': DocumentIcon,
      Submitted: DocumentCheckIcon,
      Passed: CheckCircleIcon,
      Failed: XCircleIcon,
      Active: CheckCircleIcon,
      Expired: XCircleIcon,
      Upcoming: ClockIcon
    }
    return icons[status] || DocumentIcon
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString()
  }

  const hasActiveFilters = searchTerm || statusFilter !== 'All' || questionTypeFilter !== 'All'

  if (isLoading && tests.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-800">All Tests</h2>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-none">
            <input
              type="text"
              placeholder="Search tests..."
              value={searchTerm}
              onChange={handleSearch}
              onKeyPress={handleSearchSubmit}
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] w-full text-sm"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <button 
              onClick={fetchTests}
              className="absolute right-2 top-1.5 bg-[#b98f76] text-white p-1 rounded hover:bg-[#a57d68]"
              title="Search"
            >
              <MagnifyingGlassIcon className="h-3 w-3" />
            </button>
          </div>

          {/* Filters Toggle Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center px-4 py-2 border rounded-lg text-sm ${
              showFilters ? 'bg-[#b98f76] text-white' : 'bg-white text-gray-700'
            } hover:bg-[#a57d68] hover:text-white transition-colors`}
          >
            <FunnelIcon className="h-4 w-4 mr-2" />
            Filters
            {hasActiveFilters && (
              <span className="ml-2 bg-red-500 text-white rounded-full px-2 py-1 text-xs">
                Active
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-700">Filters</h3>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-[#b98f76] hover:text-[#a57d68]"
              >
                Clear all
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Question Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Question Type</label>
              <select
                value={questionTypeFilter}
                onChange={(e) => handleQuestionTypeFilterChange(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] text-sm"
              >
                {questionTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => handleStatusFilterChange(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] text-sm"
              >
                {statusOptions.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {tests.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">
            {hasActiveFilters 
              ? "No tests match your filters." 
              : "No tests found. Create your first test!"
            }
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="text-[#b98f76] hover:text-[#a57d68] text-sm"
            >
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Summary Stats */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div>
                <span className="font-medium">Total:</span> {pagination.total} tests
              </div>
              {statusFilter !== 'All' && (
                <div>
                  <span className="font-medium">Status:</span> {statusFilter}
                </div>
              )}
              {questionTypeFilter !== 'All' && (
                <div>
                  <span className="font-medium">Question Type:</span> {questionTypeOptions.find(t => t.value === questionTypeFilter)?.label}
                </div>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Test Title
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Questions
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Question Types
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Expiry Date
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time Limit
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Passing %
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Test Status
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submission Status
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tests.map(test => {
                  const testStatus = getStatus(test)
                  const submissionStatus = getSubmissionStatus(test)
                  const StatusIcon = getStatusIcon(submissionStatus)
                  
                  return (
                    <tr key={test._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {test.title}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div>
                          <div className="font-medium">{test.client?.name}</div>
                          <div className="text-gray-400">{test.client?.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {test.questions?.length || 0}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {getQuestionTypeBadge(test)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(test.expiryDate)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {test.timeLimit > 0 ? `${test.timeLimit} min` : 'No limit'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {test.passingThreshold}%
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(testStatus)}`}>
                          {testStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(submissionStatus)}`}>
                          <StatusIcon className="h-4 w-4 mr-1" />
                          {submissionStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => onEditTest(test)}
                            className="text-[#b98f76] hover:text-[#a57d68] p-1"
                            title="Edit"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => onViewResults(test._id)}
                            className="text-blue-600 hover:text-blue-900 p-1"
                            title="View Results"
                          >
                            <ChartBarIcon className="h-4 w-4" />
                          </button>
                          {test.client?.email && submissionStatus === 'Not Submitted' && (
                            <button
                              onClick={() => handleSendReminder(test)}
                              className="text-green-600 hover:text-green-900 p-1"
                              title="Send Reminder"
                            >
                              <EnvelopeIcon className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteTest(test._id)}
                            className="text-red-600 hover:text-red-900 p-1"
                            title="Delete"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex justify-between items-center mt-6">
              <div className="text-sm text-gray-700">
                Showing {((pagination.page - 1) * pagination.limit) + 1} to{' '}
                {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
                {pagination.total} results
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                  disabled={pagination.page === 1}
                  className="px-3 py-1 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                  disabled={pagination.page === pagination.pages}
                  className="px-3 py-1 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default TestList