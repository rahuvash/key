// src/pages/ThankYou.jsx
import { Link } from 'react-router-dom';

const ThankYou = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <img 
            src="https://keybridgeadv.com/wp-content/uploads/2025/04/key_logo_01.svg" 
            alt="KeyBridge Logo" 
            className="h-16 mx-auto mb-4"
          />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Thank You!
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Your response has been recorded successfully.
          </p>
        </div>
        <div>
          {/* <Link
            to="/"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-[#b98f76] hover:bg-[#a57d68] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b98f76]"
          >
            Go Home
          </Link> */}
        </div>
      </div>
    </div>
  );
};

export default ThankYou;