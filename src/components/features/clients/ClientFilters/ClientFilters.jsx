// src/components/features/clients/ClientFilters/ClientFilters.jsx
const ClientFilters = () => {
  const filters = [
    { id: 'all', label: 'All Contacts' },
    { id: 'employee', label: 'Employee' },
    { id: 'partners', label: 'Partners' },
    { id: 'customers', label: 'Customers' }
  ]

  const views = [
    { id: 'list', label: 'List' },
    { id: 'kanban', label: 'Kanban' },
    { id: 'table', label: 'Table' },
    { id: 'grid', label: 'Grid' }
  ]

  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex space-x-2">
        {filters.map(filter => (
          <button
            key={filter.id}
            className={`px-3 py-1 rounded-lg text-sm ${filter.id === 'all' ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      
      <div className="flex space-x-1">
        {views.map(view => (
          <button
            key={view.id}
            className={`px-3 py-1 rounded-lg text-sm ${view.id === 'list' ? 'bg-gray-200 text-gray-800' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            {view.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default ClientFilters