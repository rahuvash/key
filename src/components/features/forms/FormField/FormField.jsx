// src/components/features/forms/FormField/FormField.jsx
import { useState } from 'react';
import { 
  TrashIcon, 
  ChevronUpIcon, 
  ChevronDownIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import { fieldTypes, validationTypes } from '../../../../utils/fieldTypes';

const FormField = ({ field, index, totalFields, onUpdate, onRemove, onMove }) => {
  const [showOptions, setShowOptions] = useState(field.type === 'select' || field.type === 'radio' || field.type === 'checkbox');
  const [showValidation, setShowValidation] = useState(false);


const handleTypeChange = (newType) => {
  const fieldType = fieldTypes.find(ft => ft.value === newType);
  const updatedField = {
    ...field,
    type: newType,
    options: fieldType.supportsOptions ? field.options || [] : [],
    validation: fieldType.supportsValidation ? field.validation || {} : {}
  };
  onUpdate(index, updatedField);
  setShowOptions(fieldType.supportsOptions);
  setShowValidation(fieldType.supportsValidation);
};

  const handleOptionAdd = () => {
    const newOptions = [...(field.options || []), { label: '', value: '' }];
    onUpdate(index, { ...field, options: newOptions });
  };

  const handleOptionUpdate = (optIndex, key, value) => {
    const newOptions = field.options.map((option, i) => 
      i === optIndex ? { ...option, [key]: value } : option
    );
    onUpdate(index, { ...field, options: newOptions });
  };

  const handleOptionRemove = (optIndex) => {
    const newOptions = field.options.filter((_, i) => i !== optIndex);
    onUpdate(index, { ...field, options: newOptions });
  };

  const handleValidationChange = (key, value) => {
    const newValidation = { ...field.validation, [key]: value };
    onUpdate(index, { ...field, validation: newValidation });
  };

  const currentFieldType = fieldTypes.find(ft => ft.value === field.type);

  return (
    <div className="border rounded-lg p-4 mb-4 bg-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{currentFieldType?.icon}</span>
          <h4 className="font-medium text-gray-800">Field {index + 1}</h4>
        </div>
        <div className="flex space-x-2">
          {index > 0 && (
            <button
              onClick={() => onMove(index, index - 1)}
              className="text-gray-500 hover:text-gray-700 p-1"
              title="Move up"
            >
              <ChevronUpIcon className="h-4 w-4" />
            </button>
          )}
          {index < totalFields - 1 && (
            <button
              onClick={() => onMove(index, index + 1)}
              className="text-gray-500 hover:text-gray-700 p-1"
              title="Move down"
            >
              <ChevronDownIcon className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => onRemove(index)}
            className="text-red-600 hover:text-red-900 p-1"
            title="Remove field"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Field Type *
          </label>
          <select
            value={field.type}
            onChange={(e) => handleTypeChange(e.target.value)}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
          >
            {fieldTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.icon} {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Field Label *
          </label>
          <input
            type="text"
            value={field.label}
            onChange={(e) => onUpdate(index, { ...field, label: e.target.value })}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
            placeholder="Enter field label"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Field Name *
          </label>
          <input
            type="text"
            value={field.name}
            onChange={(e) => onUpdate(index, { ...field, name: e.target.value })}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
            placeholder="Enter field name (e.g., first_name)"
            pattern="[a-zA-Z0-9_-]+"
            title="Only letters, numbers, underscores, and hyphens allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Placeholder
          </label>
          <input
            type="text"
            value={field.placeholder || ''}
            onChange={(e) => onUpdate(index, { ...field, placeholder: e.target.value })}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
            placeholder="Enter placeholder text"
          />
        </div>
      </div>

      <div className="flex items-center mb-4">
        <input
          type="checkbox"
          id={`required-${index}`}
          checked={field.required || false}
          onChange={(e) => onUpdate(index, { ...field, required: e.target.checked })}
          className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76] border-gray-300 rounded"
        />
        <label htmlFor={`required-${index}`} className="ml-2 block text-sm text-gray-900">
          Required field
        </label>
      </div>

      {/* Options Section */}
      {showOptions && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h5 className="text-sm font-medium text-gray-700">Options</h5>
            <button
              onClick={handleOptionAdd}
              className="flex items-center text-sm text-[#b98f76] hover:text-[#a57d68]"
            >
              <PlusIcon className="h-3 w-3 mr-1" />
              Add Option
            </button>
          </div>
          
          <div className="space-y-2">
            {field.options?.map((option, optIndex) => (
              <div key={optIndex} className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Option label"
                  value={option.label}
                  onChange={(e) => handleOptionUpdate(optIndex, 'label', e.target.value)}
                  className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                />
                <input
                  type="text"
                  placeholder="Option value"
                  value={option.value}
                  onChange={(e) => handleOptionUpdate(optIndex, 'value', e.target.value)}
                  className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                />
                <button
                  onClick={() => handleOptionRemove(optIndex)}
                  className="text-red-600 hover:text-red-900 p-1"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Validation Section */}
      {showValidation && (
        <div className="mb-4">
          <h5 className="text-sm font-medium text-gray-700 mb-2">Validation Rules</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {validationTypes[field.type]?.includes('minLength') && (
              <div>
                <label className="block text-sm text-gray-600 mb-1">Minimum Length</label>
                <input
                  type="number"
                  min="0"
                  value={field.validation?.minLength || ''}
                  onChange={(e) => handleValidationChange('minLength', parseInt(e.target.value) || '')}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  placeholder="Min characters"
                />
              </div>
            )}
            
            {validationTypes[field.type]?.includes('maxLength') && (
              <div>
                <label className="block text-sm text-gray-600 mb-1">Maximum Length</label>
                <input
                  type="number"
                  min="1"
                  value={field.validation?.maxLength || ''}
                  onChange={(e) => handleValidationChange('maxLength', parseInt(e.target.value) || '')}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  placeholder="Max characters"
                />
              </div>
            )}
            
            {validationTypes[field.type]?.includes('min') && (
              <div>
                <label className="block text-sm text-gray-600 mb-1">Minimum Value</label>
                <input
                  type="number"
                  value={field.validation?.min || ''}
                  onChange={(e) => handleValidationChange('min', parseFloat(e.target.value) || '')}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  placeholder="Min value"
                />
              </div>
            )}
            
            {validationTypes[field.type]?.includes('max') && (
              <div>
                <label className="block text-sm text-gray-600 mb-1">Maximum Value</label>
                <input
                  type="number"
                  value={field.validation?.max || ''}
                  onChange={(e) => handleValidationChange('max', parseFloat(e.target.value) || '')}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  placeholder="Max value"
                />
              </div>
            )}
            
            {validationTypes[field.type]?.includes('pattern') && (
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Pattern (Regex)</label>
                <input
                  type="text"
                  value={field.validation?.pattern || ''}
                  onChange={(e) => handleValidationChange('pattern', e.target.value)}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  placeholder="Enter regex pattern"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FormField;