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
  DocumentIcon
} from '@heroicons/react/24/outline'

const TestList = ({ onEditTest, onViewResults }) => {
  const [tests, setTests] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  })

  const statusOptions = ['All', 'Not Submitted', 'Submitted', 'Passed', 'Failed', 'Active', 'Expired']

  useEffect(() => {
    fetchTests()
  }, [pagination.page, statusFilter])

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
    setTimeout(() => {
      fetchTests()
    }, 500)
  }

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status)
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
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-800">All Tests</h2>
        
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => handleStatusFilterChange(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
          >
            {statusOptions.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          
          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search tests..."
              value={searchTerm}
              onChange={handleSearch}
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] w-full"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      {tests.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No tests found. Create your first test!</p>
        </div>
      ) : (
        <>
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