// src/pages/PublicForm.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { formsAPI } from '../services/api/forms';
import { DocumentTextIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const PublicForm = () => {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPublicForm();
  }, [formId]);

  const fetchPublicForm = async () => {
    try {
      setIsLoading(true);
      const response = await formsAPI.getPublicForm(formId);
      setForm(response.data.data);
    } catch (err) {
      setError('Form not found or not available');
      console.error('Error fetching public form:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (fieldName, value) => {
    setResponses(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await formsAPI.submitFormResponse(formId, { responses });
      navigate('/thank-you');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit form');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    );
  }

  if (error || !form) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
          <div className="text-center">
            <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Form Not Available</h1>
            <p className="text-gray-600 mb-4">{error || 'This form is not currently available for submission.'}</p>
            <button
              onClick={() => navigate('/')}
              className="text-[#b98f76] hover:text-[#a57d68] flex items-center justify-center"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-1" />
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md">
        <div className="bg-gradient-to-r from-[#b98f76] to-[#a57d68] p-6 text-white rounded-t-lg">
          <h1 className="text-2xl font-bold">{form.title}</h1>
          {form.description && (
            <p className="mt-2 text-blue-100">{form.description}</p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <div className="space-y-6">
            {form.fields?.map((field, index) => (
              <div key={index} className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                
                {field.type === 'textarea' ? (
                  <textarea
                    value={responses[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                    rows={4}
                  />
                ) : field.type === 'select' ? (
                  <select
                    value={responses[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                    required={field.required}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  >
                    <option value="">Select an option</option>
                    {field.options?.map((option, optIndex) => (
                      <option key={optIndex} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'radio' ? (
                  <div className="space-y-2">
                    {field.options?.map((option, optIndex) => (
                      <label key={optIndex} className="flex items-center">
                        <input
                          type="radio"
                          name={field.name}
                          value={option.value}
                          checked={responses[field.name] === option.value}
                          onChange={(e) => handleInputChange(field.name, e.target.value)}
                          required={field.required}
                          className="mr-2 text-[#b98f76] focus:ring-[#b98f76]"
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                ) : field.type === 'checkbox' ? (
                  <div className="space-y-2">
                    {field.options?.map((option, optIndex) => (
                      <label key={optIndex} className="flex items-center">
                        <input
                          type="checkbox"
                          name={field.name}
                          value={option.value}
                          checked={Array.isArray(responses[field.name]) && responses[field.name].includes(option.value)}
                          onChange={(e) => {
                            const currentValues = Array.isArray(responses[field.name]) ? responses[field.name] : [];
                            const newValues = e.target.checked
                              ? [...currentValues, option.value]
                              : currentValues.filter(v => v !== option.value);
                            handleInputChange(field.name, newValues);
                          }}
                          className="mr-2 text-[#b98f76] focus:ring-[#b98f76]"
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                ) : (
                  <input
                    type={field.type}
                    value={responses[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="mt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#b98f76] text-white py-3 px-4 rounded-lg hover:bg-[#a57d68] disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Form'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PublicForm;