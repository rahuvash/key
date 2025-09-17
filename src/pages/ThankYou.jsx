// src/pages/ThankYou.jsx (updated)
import { useLocation, Link } from 'react-router-dom'

const ThankYou = () => {
  const location = useLocation()
  const message = location.state?.message || 'Thank you for your submission!'
  const showResults = location.state?.showResults

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Thank You!</h2>
        <p className="text-gray-600 mb-6">{message}</p>
        
        {showResults && (
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <p className="text-blue-700">
              Your test results will be available shortly. You'll receive an email with your score.
            </p>
          </div>
        )}
{/*         
        <Link
          to="/"
          className="inline-block bg-[#b98f76] text-white px-6 py-2 rounded-lg hover:bg-[#a57d68] transition-colors"
        >
          Return Home
        </Link> */}
      </div>
    </div>
  )
}

export default ThankYou