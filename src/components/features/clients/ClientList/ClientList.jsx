// src/components/features/clients/ClientList/ClientList.jsx (updated)
import { useState, useEffect } from 'react'
import { clientsAPI } from '../../../../services/api/clients'
import { 
  PencilIcon, 
  TrashIcon, 
  PhoneIcon, 
  EnvelopeIcon,
  EyeIcon,
  EyeSlashIcon,
  CheckCircleIcon,
  XCircleIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  EllipsisVerticalIcon
} from '@heroicons/react/24/outline'

const ClientList = ({ onEditClient }) => {
  const [clients, setClients] = useState([])
  const [selectedClient, setSelectedClient] = useState(null)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  })
  const [actionMenuOpen, setActionMenuOpen] = useState(null)

  const categories = ['All', 'Employee', 'Partners', 'Customers']
  const statusOptions = ['All', 'Active', 'Inactive', 'Pending']

  useEffect(() => {
    fetchClients()
  }, [pagination.page, selectedCategory, statusFilter])

  const fetchClients = async () => {
    try {
      setIsLoading(true)
      const params = {
        page: pagination.page,
        limit: pagination.limit
      }
      
      if (searchTerm) {
        params.search = searchTerm
      }
      
      if (selectedCategory && selectedCategory !== 'All') {
        params.category = selectedCategory
      }

      if (statusFilter && statusFilter !== 'All') {
        params.status = statusFilter
      }
      
      const response = await clientsAPI.getClients(params)
      setClients(response.data.data)
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination.total,
        pages: response.data.pagination.pages
      }))
    } catch (err) {
      setError('Failed to fetch clients')
      console.error('Error fetching clients:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    // Debounce search
    setTimeout(() => {
      fetchClients()
    }, 500)
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleDeleteClient = async (id) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      try {
        await clientsAPI.deleteClient(id)
        // Refresh the list
        fetchClients()
      } catch (err) {
        setError('Failed to delete client')
        console.error('Error deleting client:', err)
      }
    }
    setActionMenuOpen(null)
  }

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const response = await clientsAPI.toggleClientStatus(id)
      // Update local state
      setClients(clients.map(c => 
        c._id === id ? response.data.data : c
      ))
    } catch (err) {
      setError('Failed to update client status')
      console.error('Error toggling client status:', err)
    }
    setActionMenuOpen(null)
  }

  const handleViewDetails = async (clientId) => {
    try {
      setIsLoading(true)
      const response = await clientsAPI.getClient(clientId)
      setSelectedClient(response.data.data)
      setShowDetailModal(true)
    } catch (err) {
      setError('Failed to fetch client details')
      console.error('Error fetching client details:', err)
    } finally {
      setIsLoading(false)
    }
    setActionMenuOpen(null)
  }

  const closeDetailModal = () => {
    setShowDetailModal(false)
    setSelectedClient(null)
  }

  const toggleActionMenu = (clientId) => {
    setActionMenuOpen(actionMenuOpen === clientId ? null : clientId)
  }

  const getStatusBadgeColor = (status) => {
    const colors = {
      Active: 'bg-green-100 text-green-800',
      Inactive: 'bg-red-100 text-red-800',
      Pending: 'bg-yellow-100 text-yellow-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getCategoryBadgeColor = (category) => {
    const colors = {
      Employee: 'bg-blue-100 text-blue-800',
      Partners: 'bg-purple-100 text-purple-800',
      Customers: 'bg-green-100 text-green-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  if (isLoading && clients.length === 0) {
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
        <h2 className="text-lg font-semibold text-gray-800">All Clients</h2>
        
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
          
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          
          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search clients..."
              value={searchTerm}
              onChange={handleSearch}
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] w-full"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      {clients.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No clients found. Add your first client!</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone
                  </th>
                  {/* <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th> */}
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {clients.map(client => (
                  <tr key={client._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {client.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {client.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {client.phone || '-'}
                    </td>
                    {/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryBadgeColor(client.category)}`}>
                        {client.category}
                      </span>
                    </td> */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button
                        onClick={() => handleToggleStatus(client._id, client.status)}
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          getStatusBadgeColor(client.status)
                        } hover:opacity-80`}
                      >
                        {client.status === 'Active' ? (
                          <>
                            <CheckCircleIcon className="h-4 w-4 mr-1" />
                            Active
                          </>
                        ) : client.status === 'Inactive' ? (
                          <>
                            <XCircleIcon className="h-4 w-4 mr-1" />
                            Inactive
                          </>
                        ) : (
                          <>
                            <EyeIcon className="h-4 w-4 mr-1" />
                            Pending
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 relative">
                      <button
                        onClick={() => toggleActionMenu(client._id)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <EllipsisVerticalIcon className="h-5 w-5" />
                      </button>
                      
                      {actionMenuOpen === client._id && (
                        <div className="fixed right-0 -mt-14 w-48 bg-white rounded-md shadow-lg z-10 border">
                          <div className="py-1">
                            <button
                              onClick={() => onEditClient(client)}
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                            >
                              <PencilIcon className="h-4 w-4 mr-2" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleViewDetails(client._id)}
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                            >
                              <EyeIcon className="h-4 w-4 mr-2" />
                              View Details
                            </button>
                            {client.phone && (
                              <a
                                href={`tel:${client.phone}`}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                <PhoneIcon className="h-4 w-4 mr-2" />
                                Call
                              </a>
                            )}
                            <a
                              href={`mailto:${client.email}`}
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                            >
                              <EnvelopeIcon className="h-4 w-4 mr-2" />
                              Email
                            </a>
                            <button
                              onClick={() => handleDeleteClient(client._id)}
                              className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left"
                            >
                              <TrashIcon className="h-4 w-4 mr-2" />
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Client Detail Modal */}
          {showDetailModal && selectedClient && (
            <div className="absolute inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-2/3 xl:w-1/2 shadow-lg rounded-md bg-white">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Client Details</h3>
                  <button
                    onClick={closeDetailModal}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </div>

                <div className="bg-gradient-to-r from-[#b98f76] to-[#a57d68] p-6 text-white rounded-lg mb-4">
                  <div className="flex items-center">
                    <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-2xl font-bold mr-4">
                      {selectedClient.name.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">{selectedClient.name}</h2>
                      <p className="text-blue-100">{selectedClient.email}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-md font-semibold text-gray-800 mb-3">Contact Information</h4>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="text-gray-900">{selectedClient.email}</p>
                      </div>
                      
                      {selectedClient.phone && (
                        <div>
                          <p className="text-sm text-gray-600">Phone</p>
                          <p className="text-gray-900">{selectedClient.phone}</p>
                        </div>
                      )}
                      
                      {selectedClient.location && (
                        <div>
                          <p className="text-sm text-gray-600">Location</p>
                          <p className="text-gray-900">{selectedClient.location}</p>
                        </div>
                      )}
                      
                      <div>
                        <p className="text-sm text-gray-600">Joined Date</p>
                        <p className="text-gray-900">{new Date(selectedClient.joiningDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-md font-semibold text-gray-800 mb-3">Client Information</h4>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Status</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadgeColor(selectedClient.status)}`}>
                          {selectedClient.status}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Category</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryBadgeColor(selectedClient.category)}`}>
                          {selectedClient.category}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Gender</span>
                        <span className="text-gray-900">{selectedClient.gender || 'Not specified'}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Client Since</span>
                        <span className="text-gray-900">
                          {new Date(selectedClient.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-6">
                  <a
                    href={`mailto:${selectedClient.email}`}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center"
                  >
                    <EnvelopeIcon className="h-4 w-4 mr-1" />
                    Send Email
                  </a>
                  {selectedClient.phone && (
                    <a
                      href={`tel:${selectedClient.phone}`}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                    >
                      <PhoneIcon className="h-4 w-4 mr-1" />
                      Call Client
                    </a>
                  )}
                  <button
                    onClick={() => {
                      closeDetailModal()
                      onEditClient(selectedClient)
                    }}
                    className="px-4 py-2 bg-[#b98f76] text-white rounded-lg hover:bg-[#a57d68]"
                  >
                    Edit Client
                  </button>
                </div>
              </div>
            </div>
          )}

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

export default ClientList