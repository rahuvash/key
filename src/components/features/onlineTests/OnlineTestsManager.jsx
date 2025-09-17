// src/components/features/onlineTests/OnlineTestsManager.jsx
import { useState } from 'react'
import TestList from './TestList/TestList.jsx'
import TestForm from './TestForm/TestForm'
import TestResults from './TestResults/TestResults.jsx'
import { PlusIcon } from '@heroicons/react/24/outline'

const OnlineTestsManager = () => {
  const [activeTab, setActiveTab] = useState('list')
  const [editingTest, setEditingTest] = useState(null)
  const [viewingTestId, setViewingTestId] = useState(null)

  const handleEditTest = (test) => {
    setEditingTest(test)
    setActiveTab('form')
  }

  const handleViewResults = (testId) => {
    setViewingTestId(testId)
    setActiveTab('results')
  }

  const handleCancelEdit = () => {
    setEditingTest(null)
    setActiveTab('list')
  }

  const handleBackFromResults = () => {
    setViewingTestId(null)
    setActiveTab('list')
  }

  const handleSuccess = () => {
    setEditingTest(null)
    setActiveTab('list')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Online Tests</h1>
        {activeTab === 'list' && (
          <button 
            onClick={() => setActiveTab('form')}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-1" />
            Create New Test
          </button>
        )}
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="border-b">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('list')}
              className={`px-6 py-3 text-sm font-medium ${activeTab === 'list' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Test List
            </button>
            {activeTab === 'form' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'form' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {editingTest ? 'Edit Test' : 'Create Test'}
              </button>
            )}
            {activeTab === 'results' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'results' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Test Results
              </button>
            )}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'list' && (
            <TestList 
              onEditTest={handleEditTest}
              onViewResults={handleViewResults}
            />
          )}
          {activeTab === 'form' && (
            <TestForm 
              test={editingTest} 
              onCancel={handleCancelEdit}
              onSuccess={handleSuccess}
            />
          )}
          {activeTab === 'results' && (
            <TestResults 
              testId={viewingTestId}
              onBack={handleBackFromResults}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default OnlineTestsManager