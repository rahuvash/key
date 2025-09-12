// src/components/features/forms/FormResponses/FormResponses.jsx
import { useState, useEffect } from 'react';
import { formsAPI } from '../../../../services/api/forms';
import { 
  ArrowLeftIcon, 
  EyeIcon, 
  DownloadIcon,
  ClipboardIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const FormResponses = ({ formId, onBack }) => {
  const [responses, setResponses] = useState([]);
  const [form, setForm] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchData();
  }, [formId]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [formResponse, responsesResponse] = await Promise.all([
        formsAPI.getForm(formId),
        formsAPI.getFormResponses(formId)
      ]);
      
      setForm(formResponse.data.data);
      setResponses(responsesResponse.data.data);
    } catch (err) {
      setError('Failed to fetch form responses');
    } finally {
      setIsLoading(false);
    }
  };

  const generateShareableLink = async () => {
    try {
      const response = await formsAPI.generateShareableLink(formId);
      const link = response.data.data.link;
      
      navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setError('Failed to generate shareable link');
    }
  };

  const exportToCSV = () => {
    if (!form || responses.length === 0) return;

    const headers = form.fields.map(field => `"${field.label}"`).join(',');
    const rows = responses.map(response => {
      return form.fields.map(field => {
        const value = response.responses[field.name];
        if (Array.isArray(value)) {
          return `"${value.join(', ')}"`;
        }
        return `"${value || ''}"`;
      }).join(',');
    });

    const csvContent = [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${form.title.replace(/\s+/g, '_')}_responses.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const formatResponseValue = (value) => {
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    return value || 'Not provided';
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <button 
            onClick={onBack}
            className="text-[#b98f76] hover:text-[#a57d68] mb-2 flex items-center text-sm"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            Back to Form
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Form Responses</h1>
          {form && (
            <p className="text-gray-600 mt-1">{form.title}</p>
          )}
        </div>
        <div className="flex space-x-2">
          <button
            onClick={generateShareableLink}
            className="flex items-center px-3 py-2 bg-[#b98f76] text-white rounded-lg hover:bg-[#a57d68]"
          >
            {copied ? (
              <CheckCircleIcon className="h-4 w-4 mr-1" />
            ) : (
              <ClipboardIcon className="h-4 w-4 mr-1" />
            )}
            {copied ? 'Copied!' : 'Get Shareable Link'}
          </button>
          <button
            onClick={exportToCSV}
            className="flex items-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            <DownloadIcon className="h-4 w-4 mr-1" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">
              Responses ({responses.length})
            </h2>
            <div className="text-sm text-gray-500">
              {form?.submissions || 0} total submissions
            </div>
          </div>
        </div>

        {responses.length === 0 ? (
          <div className="text-center py-12">
            <EyeIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No responses yet. Share your form to collect responses.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted At
                  </th>
                  {form?.fields.map((field, index) => (
                    <th key={index} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {field.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {responses.map((response, index) => (
                  <tr key={response._id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(response.createdAt).toLocaleString()}
                    </td>
                    {form?.fields.map((field, fieldIndex) => (
                      <td key={fieldIndex} className="px-6 py-4 text-sm text-gray-900">
                        {formatResponseValue(response.responses[field.name])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Shareable Link Modal */}
      {copied && (
        <div className="fixed bottom-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center">
            <CheckCircleIcon className="h-4 w-4 mr-2" />
            Link copied to clipboard!
          </div>
        </div>
      )}
    </div>
  );
};

export default FormResponses;