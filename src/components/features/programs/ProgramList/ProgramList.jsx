// src/components/features/programs/ProgramList/ProgramList.jsx
import { useState, useEffect } from 'react'
import { programsAPI } from '../../../../services/api/programs'
import { 
  PencilIcon, 
  TrashIcon, 
  EyeIcon,
  PlusIcon,
  ChartBarIcon,
  CheckCircleIcon,
  XCircleIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline'
import { getCountryFlag } from '../../../../utils/countryFlags'

const ProgramList = ({ onEditProgram, onViewDetails, onAddProgram }) => {
  const [programs, setPrograms] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [countryFilter, setCountryFilter] = useState('All')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  })

  const statusOptions = ['All', 'active', 'inactive', 'draft']
  const countryOptions = ['All', 'US', 'UK', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'JP', 'CN', 'IN']

  useEffect(() => {
    fetchPrograms()
  }, [pagination.page, statusFilter, countryFilter])

  const fetchPrograms = async () => {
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

      if (countryFilter && countryFilter !== 'All') {
        params.country = countryFilter
      }
      
      const response = await programsAPI.getPrograms(params)
      setPrograms(response.data.data)
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination.total,
        pages: response.data.pagination.pages
      }))
    } catch (err) {
      setError('Failed to fetch programs')
      console.error('Error fetching programs:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    // Debounce search
    setTimeout(() => {
      fetchPrograms()
    }, 500)
  }

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleCountryFilterChange = (country) => {
    setCountryFilter(country)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleDeleteProgram = async (id) => {
    if (window.confirm('Are you sure you want to delete this program?')) {
      try {
        await programsAPI.deleteProgram(id)
        // Refresh the list
        fetchPrograms()
      } catch (err) {
        setError('Failed to delete program')
        console.error('Error deleting program:', err)
      }
    }
  }

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const response = await programsAPI.toggleProgramStatus(id)
      // Update local state
      setPrograms(programs.map(p => 
        p._id === id ? response.data.data : p
      ))
    } catch (err) {
      setError('Failed to update program status')
      console.error('Error toggling program status:', err)
    }
  }

  const getStatusBadgeColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-red-100 text-red-800',
      draft: 'bg-yellow-100 text-yellow-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const calculateProgress = (program) => {
    if (program.totalSteps === 0) return 0
    return Math.round((program.completedSteps / program.totalSteps) * 100)
  }

  if (isLoading && programs.length === 0) {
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
        <h2 className="text-lg font-semibold text-gray-800">All Programs</h2>
        
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => handleStatusFilterChange(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
          >
            {statusOptions.map(option => (
              <option key={option} value={option}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </option>
            ))}
          </select>
          
          {/* Country Filter */}
          <select
            value={countryFilter}
            onChange={(e) => handleCountryFilterChange(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
          >
            <option value="All">All Countries</option>
            {countryOptions.filter(c => c !== 'All').map(country => (
              <option key={country} value={country}>
                {country} {getCountryFlag(country)}
              </option>
            ))}
          </select>
          
          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search programs..."
              value={searchTerm}
              onChange={handleSearch}
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] w-full"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      {programs.length === 0 ? (
        <div className="text-center py-12">
          <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">No programs found. Create your first program!</p>
          <button
            onClick={onAddProgram}
            className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68] flex items-center mx-auto"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            Add Program
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6">
            {programs.map(program => (
              <div key={program._id} className="bg-white rounded-lg shadow p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                          {program.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(program.status)}`}>
                            {program.status === 'active' ? (
                              <CheckCircleIcon className="h-3 w-3 mr-1" />
                            ) : program.status === 'inactive' ? (
                              <XCircleIcon className="h-3 w-3 mr-1" />
                            ) : null}
                            {program.status.charAt(0).toUpperCase() + program.status.slice(1)}
                          </span>
                          <span className="text-sm text-gray-600">
                            {getCountryFlag(program.country)} {program.country}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => onViewDetails(program._id)}
                          className="text-blue-600 hover:text-blue-900 p-1"
                          title="View Details"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onEditProgram(program)}
                          className="text-[#b98f76] hover:text-[#a57d68] p-1"
                          title="Edit"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProgram(program._id)}
                          className="text-red-600 hover:text-red-900 p-1"
                          title="Delete"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    {program.description && (
                      <p className="text-gray-600 mb-4">{program.description}</p>
                    )}
                    
                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{calculateProgress(program)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-[#b98f76] h-2 rounded-full transition-all duration-300"
                          style={{ width: `${calculateProgress(program)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {program.completedSteps} of {program.totalSteps} steps completed
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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

export default ProgramList