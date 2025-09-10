// src/data/mockData.js
export const clientsData = [
  {
    id: 1,
    userId: '66865fa630dda9b79a3e48f',
    name: 'Robert Fox',
    email: 'robertfox@example.com',
    phone: '(671) 555-0110',
    category: 'Employee',
    location: 'Austin',
    gender: 'Male',
    joiningDate: '04/07/2024'
  },
  {
    id: 2,
    userId: '6687ec6803fdfd2c0e6f898b',
    name: 'Cody Fisher',
    email: 'codyfisher@example.com',
    phone: '(505) 555-0125',
    category: 'Customers',
    location: 'Orange',
    gender: 'Male',
    joiningDate: '05/07/2024'
  },
  {
    id: 3,
    userId: '6687ecf803fdfd2c0e6f8992',
    name: 'Albert Flores',
    email: 'albertflores@example.com',
    phone: '(704) 555-0127',
    category: 'Customers',
    location: 'Pembroke Pines',
    gender: 'Female',
    joiningDate: '05/07/2024'
  },
  {
    id: 4,
    userId: '6687ecf503fdfd2c0e6f89b8',
    name: 'Floyd Miles',
    email: 'floydmiles@example.com',
    phone: '(403) 555-0128',
    category: 'Employee',
    location: 'Fairfield',
    gender: 'Male',
    joiningDate: '05/07/2024'
  },
  {
    id: 5,
    userId: '6687ec203fdfd2c0e6f896',
    name: 'Arlene McCoy',
    email: 'arlenemccoy@example.com',
    phone: '(219) 555-0114',
    category: 'Partners',
    location: 'Toledo',
    gender: 'Female',
    joiningDate: '06/07/2024'
  }
]

export const questionsData = [
  {
    id: 1,
    title: 'What is your full name?',
    category: 'Personal',
    type: 'text',
    required: true,
    createdDate: '01/08/2024'
  },
  {
    id: 2,
    title: 'Please describe your educational background',
    category: 'Education',
    type: 'textarea',
    required: true,
    createdDate: '02/08/2024'
  },
  {
    id: 3,
    title: 'What type of visa are you applying for?',
    category: 'Visa',
    type: 'select',
    options: ['Tourist', 'Student', 'Work', 'Business', 'Permanent Residence'],
    required: true,
    createdDate: '03/08/2024'
  },
  {
    id: 4,
    title: 'Which countries have you visited in the last 5 years?',
    category: 'Travel',
    type: 'checkbox',
    options: ['USA', 'UK', 'Australia', 'Canada', 'European countries', 'Asian countries'],
    required: false,
    createdDate: '04/08/2024'
  },
  {
    id: 5,
    title: 'What is your current employment status?',
    category: 'Work',
    type: 'radio',
    options: ['Employed', 'Self-employed', 'Student', 'Unemployed', 'Retired'],
    required: true,
    createdDate: '05/08/2024'
  }
]