// src/components/features/forms/FormPreview/FormPreview.jsx
import { useState } from 'react';

const FormPreview = ({ form }) => {
  const [responses, setResponses] = useState({});

  const handleInputChange = (fieldName, value) => {
    setResponses(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const renderField = (field) => {
    const commonProps = {
      id: field.name,
      name: field.name,
      required: field.required,
      placeholder: field.placeholder,
      value: responses[field.name] || '',
      onChange: (e) => handleInputChange(field.name, e.target.value),
      className: "w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
    };

    switch (field.type) {
      case 'text':
      case 'email':
      case 'number':
        return <input type={field.type} {...commonProps} />;
      
      case 'textarea':
        return <textarea rows={4} {...commonProps} />;
      
      case 'select':
        return (
          <select {...commonProps}>
            <option value="">Select an option</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      
      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <label key={index} className="flex items-center">
                <input
                  type="radio"
                  name={field.name}
                  value={option.value}
                  checked={responses[field.name] === option.value}
                  onChange={(e) => handleInputChange(field.name, e.target.value)}
                  className="mr-2 text-[#b98f76] focus:ring-[#b98f76]"
                  required={field.required}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );
      
      case 'checkbox':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <label key={index} className="flex items-center">
                <input
                  type="checkbox"
                  name={field.name}
                  value={option.value}
                  checked={Array.isArray(responses[field.name]) && responses[field.name].includes(option.value)}
                  onChange={(e) => {
                    const currentValues = Array.isArray(responses[field.name]) ? responses[field.name] : [];
                    const newValues = e.target.checked
                      ? [...currentValues, option.value]
                      : currentValues.filter(val => val !== option.value);
                    handleInputChange(field.name, newValues);
                  }}
                  className="mr-2 text-[#b98f76] focus:ring-[#b98f76]"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );
      
      case 'date':
        return <input type="date" {...commonProps} />;
      
      case 'file':
        return <input type="file" {...commonProps} />;
      
      default:
        return <input type="text" {...commonProps} />;
    }
  };

  if (!form) return null;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Form Preview</h3>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="text-center mb-6">
          <h4 className="text-xl font-bold text-gray-800">{form.title}</h4>
          {form.description && (
            <p className="text-gray-600 mt-2">{form.description}</p>
          )}
        </div>

        <form className="space-y-6">
          {form.fields?.map((field, index) => (
            <div key={index} className="space-y-2">
              <label htmlFor={field.name} className="block text-sm font-medium text-gray-700">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {renderField(field)}
            </div>
          ))}

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-[#b98f76] text-white py-3 px-4 rounded-lg hover:bg-[#a57d68] focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
            >
              Submit Form
            </button>
          </div>
        </form>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h5 className="text-sm font-medium text-blue-800 mb-2">Form Data Structure</h5>
        <pre className="text-xs bg-white p-3 rounded overflow-x-auto">
          {JSON.stringify(responses, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default FormPreview;