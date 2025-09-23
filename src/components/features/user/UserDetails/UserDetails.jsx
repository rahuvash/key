  // src/components/features/user/UserDetails/UserDetails.jsx
  import { clientsData } from '../../../../data/mockData'
  import { ArrowLeftIcon, PhoneIcon, EnvelopeIcon, MapPinIcon, CalendarIcon } from '@heroicons/react/24/outline'

  const UserDetails = ({ userId, setCurrentPage }) => {
    // Find the user by ID
    const user = clientsData.find(client => client.userId === userId) || clientsData[0]
    
    const handleBackToClients = () => {
      setCurrentPage('clients')
    }

    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <div>
            <button 
              onClick={handleBackToClients}
              className="text-[#b98f76] hover:text-[#a57d68] mb-2 flex items-center text-sm"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-1" />
              Back to Clients
            </button>
            <h1 className="text-2xl font-bold text-gray-800">User Details</h1>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-[#b98f76] to-[#a57d68] p-6 text-white">
            <div className="flex items-center">
              <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-2xl font-bold mr-4">
                {user.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-semibold">{user.name}</h2>
                <p className="text-blue-100">{user.email}</p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-4">
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">User</span>
                <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">No Address</span>
              </div>
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 text-sm">
                Disable User
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <EnvelopeIcon className="h-5 w-5 text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="text-gray-900">{user.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <PhoneIcon className="h-5 w-5 text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="text-gray-900">{user.phone || '(671) 555-0110'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <MapPinIcon className="h-5 w-5 text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="text-gray-900">{user.location || 'Austin, Texas'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <CalendarIcon className="h-5 w-5 text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">Joined</p>
                      <p className="text-gray-900">{user.joiningDate}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">User Details</h3>
                
                <div className="space-y-3">
                  {['Postboard', 'Clients', 'Programs', 'Clients Progress', 'Forms', 'Online Test', 'Image Test', 'Questionnaire'].map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
                      <div className="flex items-center">
                        <div className="w-5 h-5 rounded border border-gray-300 flex items-center justify-center mr-3 bg-[#b98f76] border-[#b98f76]">
                          <span className="text-white text-xs">✓</span>
                        </div>
                        <span className="text-gray-700">{item}</span>
                      </div>
                      <span className="text-xs text-gray-500">Active</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Edit Personal Information</h3>
              <p className="text-gray-600 mb-4">Update the personal details of the client here.</p>
              
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    defaultValue={user.name}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    defaultValue={user.email}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="text" 
                    defaultValue={user.phone || "+1 (671) 555-0110"}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input 
                    type="text" 
                    defaultValue={user.location || "Austin, Texas"}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <button 
                    type="button"
                    className="mt-2 bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68]"
                  >
                    Update Information
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    )
  }

  export default UserDetails