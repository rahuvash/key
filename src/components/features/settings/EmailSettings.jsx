// src/components/features/settings/EmailSettings.jsx
import { useState } from 'react'
import { emailAPI } from '../../../services/api/email'

const EmailSettings = () => {
  const [isTesting, setIsTesting] = useState(false)
  const [testResult, setTestResult] = useState(null)

  const handleTestConnection = async () => {
    setIsTesting(true)
    setTestResult(null)
    
    try {
      const response = await emailAPI.testConnection()
      setTestResult({
        success: response.data.success,
        message: response.data.message
      })
    } catch (error) {
      setTestResult({
        success: false,
        message: error.response?.data?.message || 'Connection test failed'
      })
    } finally {
      setIsTesting(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Email Settings</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Host</label>
          <input
            type="text"
            value={process.env.EMAIL_HOST || 'smtp-relay.sendinblue.com'}
            disabled
            className="w-full p-2 border rounded-lg bg-gray-50"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Port</label>
          <input
            type="text"
            value={process.env.EMAIL_PORT || '587'}
            disabled
            className="w-full p-2 border rounded-lg bg-gray-50"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email User</label>
          <input
            type="text"
            value={process.env.EMAIL_USER || '89db1c001@smtp-brevo.com'}
            disabled
            className="w-full p-2 border rounded-lg bg-gray-50"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">From Email</label>
          <input
            type="text"
            value={process.env.EMAIL_FROM || 'ragasoftsolutions@gmail.com'}
            disabled
            className="w-full p-2 border rounded-lg bg-gray-50"
          />
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Test Connection</h3>
        
        <button
          onClick={handleTestConnection}
          disabled={isTesting}
          className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68] disabled:opacity-50"
        >
          {isTesting ? 'Testing...' : 'Test Email Connection'}
        </button>

        {testResult && (
          <div className={`mt-4 p-4 rounded-lg ${
            testResult.success 
              ? 'bg-green-100 border border-green-400 text-green-700' 
              : 'bg-red-100 border border-red-400 text-red-700'
          }`}>
            {testResult.message}
          </div>
        )}
      </div>

      <div className="border-t pt-6 mt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Email Templates</h3>
        <p className="text-gray-600 mb-4">The system uses the following email templates:</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800">Test Invitation</h4>
            <p className="text-sm text-gray-600">Sent when a new test is assigned to a client</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800">Test Reminder</h4>
            <p className="text-sm text-gray-600">Sent as a reminder for pending tests</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800">Test Results</h4>
            <p className="text-sm text-gray-600">Sent when test results are available (if enabled)</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800">Client Welcome</h4>
            <p className="text-sm text-gray-600">Sent when a new client account is created</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmailSettings