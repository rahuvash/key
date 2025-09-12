// src/utils/fieldTypes.js
export const fieldTypes = [
  {
    value: 'text',
    label: 'Text Input',
    icon: '📝',
    supportsOptions: false,
    supportsValidation: true
  },
  {
    value: 'textarea',
    label: 'Text Area',
    icon: '📄',
    supportsOptions: false,
    supportsValidation: true
  },
  {
    value: 'number',
    label: 'Number',
    icon: '🔢',
    supportsOptions: false,
    supportsValidation: true
  },
  {
    value: 'email',
    label: 'Email',
    icon: '📧',
    supportsOptions: false,
    supportsValidation: true
  },
  {
    value: 'select',
    label: 'Dropdown',
    icon: '📋',
    supportsOptions: true,
    supportsValidation: false
  },
  {
    value: 'radio',
    label: 'Radio Buttons',
    icon: '🔘',
    supportsOptions: true,
    supportsValidation: false
  },
  {
    value: 'checkbox',
    label: 'Checkboxes',
    icon: '☑️',
    supportsOptions: true,
    supportsValidation: false
  },
  {
    value: 'date',
    label: 'Date',
    icon: '📅',
    supportsOptions: false,
    supportsValidation: false
  },
  {
    value: 'file',
    label: 'File Upload',
    icon: '📎',
    supportsOptions: false,
    supportsValidation: false
  }
];

export const formCategories = [
  'Visa Application',
  'Client Intake',
  'Document Upload',
  'Assessment',
  'Other'
];

export const validationTypes = {
  text: ['minLength', 'maxLength', 'pattern'],
  textarea: ['minLength', 'maxLength', 'pattern'],
  number: ['min', 'max'],
  email: ['pattern']
};