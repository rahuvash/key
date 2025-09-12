import { useState, useEffect } from 'react'
import { formsAPI } from '../../../../services/api/forms'
import { 
  PencilIcon, 
  TrashIcon, 
  EyeIcon,
  PlusIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  XCircleIcon,
  MagnifyingGlassIcon,
  ShareIcon
} from '@heroicons/react/24/outline'

const FormList = ({ onEditForm, onViewDetails, onAddForm }) => {
  const [forms, setForms] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  })

  const statusOptions = ['All', 'active', 'inactive', 'draft']
  const categoryOptions = ['All', 'Visa Application', 'Client Intake', 'Document Upload', 'Assessment', 'Other']

  useEffect(() => {
    fetchForms()
  }, [pagination.page, statusFilter, categoryFilter])

  const fetchForms = async () => {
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

      if (categoryFilter && categoryFilter !== 'All') {
        params.category = categoryFilter
      }
      
      const response = await formsAPI.getForms(params)
      setForms(response.data.data)
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination.total,
        pages: response.data.pagination.pages
      }))
    } catch (err) {
      setError('Failed to fetch forms')
      console.error('Error fetching forms:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    // Debounce search
    setTimeout(() => {
      fetchForms()
    }, 500)
  }

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleCategoryFilterChange = (category) => {
    setCategoryFilter(category)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleDeleteForm = async (id) => {
    if (window.confirm('Are you sure you want to delete this form?')) {
      try {
        await formsAPI.deleteForm(id)
        // Refresh the list
        fetchForms()
      } catch (err) {
        setError('Failed to delete form')
        console.error('Error deleting form:', err)
      }
    }
  }

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const response = await formsAPI.toggleFormStatus(id)
      // Update local state
      setForms(forms.map(f => 
        f._id === id ? response.data.data : f
      ))
    } catch (err) {
      setError('Failed to update form status')
      console.error('Error toggling form status:', err)
    }
  }

  const handleShareForm = async (formId) => {
    try {
      const response = await formsAPI.generateShareLink(formId);
      const shareLink = response.data.data.shareLink;
      
      // Copy to clipboard
      await navigator.clipboard.writeText(shareLink);
      alert('Share link copied to clipboard!');
    } catch (err) {
      setError('Failed to generate share link');
      console.error('Error generating share link:', err);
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

  const getCategoryBadgeColor = (category) => {
    const colors = {
      'Visa Application': 'bg-blue-100 text-blue-800',
      'Client Intake': 'bg-purple-100 text-purple-800',
      'Document Upload': 'bg-orange-100 text-orange-800',
      'Assessment': 'bg-teal-100 text-teal-800',
      'Other': 'bg-gray-100 text-gray-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  if (isLoading && forms.length === 0) {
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
        <h2 className="text-lg font-semibold text-gray-800">All Forms</h2>
        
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
          
          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => handleCategoryFilterChange(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
          >
            {categoryOptions.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          
          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search forms..."
              value={searchTerm}
              onChange={handleSearch}
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] w-full"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      {forms.length === 0 ? (
        <div className="text-center py-12">
          <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">No forms found. Create your first form!</p>
          <button
            onClick={onAddForm}
            className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68] flex items-center mx-auto"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            Add Form
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6">
            {forms.map(form => (
              <div key={form._id} className="bg-white rounded-lg shadow p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                          {form.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(form.status)}`}>
                            {form.status === 'active' ? (
                              <CheckCircleIcon className="h-3 w-3 mr-1" />
                            ) : form.status === 'inactive' ? (
                              <XCircleIcon className="h-3 w-3 mr-1" />
                            ) : null}
                            {form.status.charAt(0).toUpperCase() + form.status.slice(1)}
                          </span>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryBadgeColor(form.category)}`}>
                            {form.category}
                          </span>
                          {form.isPublic && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              Public
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        { form.status === 'active' && (
                          <button
                            onClick={() => handleShareForm(form._id)}
                            className="text-blue-600 hover:text-blue-900 p-1"
                            title="Share Form"
                          >
                            <ShareIcon className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => onViewDetails(form._id)}
                          className="text-blue-600 hover:text-blue-900 p-1"
                          title="View Details"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onEditForm(form)}
                          className="text-[#b98f76] hover:text-[#a57d68] p-1"
                          title="Edit"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteForm(form._id)}
                          className="text-red-600 hover:text-red-900 p-1"
                          title="Delete"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    {form.description && (
                      <p className="text-gray-600 mb-4">{form.description}</p>
                    )}
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{form.fields?.length || 0} fields</span>
                      <span>{form.submissions || 0} submissions</span>
                      <span>Version {form.version}</span>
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

export default FormList