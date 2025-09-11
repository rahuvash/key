  // src/components/features/clients/Clients.jsx (updated)
  import { useState } from 'react'
  import ClientList from './ClientList/ClientList'
  import ClientForm from './ClientForm/ClientForm'
  import { PlusIcon } from '@heroicons/react/24/outline'

  const Clients = () => {
    const [activeTab, setActiveTab] = useState('list')
    const [editingClient, setEditingClient] = useState(null)

    const handleEditClient = (client) => {
      setEditingClient(client)
      setActiveTab('form')
    }

    const handleCancelEdit = () => {
      setEditingClient(null)
      setActiveTab('list')
    }

    const handleSuccess = () => {
      setEditingClient(null)
      setActiveTab('list')
    }

    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Clients</h1>
          {activeTab === 'list' && (
            <button 
              onClick={() => setActiveTab('form')}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover flex items-center"
            >
              <PlusIcon className="h-5 w-5 mr-1" />
              Add New Client
            </button>
          )}
        </div>
        
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="border-b">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('list')}
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'list' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Client List
              </button>
              {activeTab === 'form' && (
                <button
                  className={`px-6 py-3 text-sm font-medium ${activeTab === 'form' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {editingClient ? 'Edit Client' : 'Add Client'}
                </button>
              )}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'list' && (
              <ClientList 
                onEditClient={handleEditClient}
              />
            )}
            {activeTab === 'form' && (
              <ClientForm 
                client={editingClient} 
                onCancel={handleCancelEdit}
                onSuccess={handleSuccess}
              />
            )}
          </div>
        </div>
      </div>
    )
  }

  export default Clients