// src/components/features/questions/QuestionsManager.jsx
import { useState } from 'react'
import QuestionList from './QuestionList/QuestionList'
import QuestionForm from './QuestionForm/QuestionForm'
import { PlusIcon } from '@heroicons/react/24/outline'

const QuestionsManager = () => {
  const [activeTab, setActiveTab] = useState('list')
  const [editingQuestion, setEditingQuestion] = useState(null)

  const handleEditQuestion = (question) => {
    setEditingQuestion(question)
    setActiveTab('form')
  }

  const handleCancel = () => {
    setEditingQuestion(null)
    setActiveTab('list')
  }

  const handleSuccess = () => {
    setEditingQuestion(null)
    setActiveTab('list')
  }

  const handleAddQuestion = () => {
    setEditingQuestion(null)
    setActiveTab('form')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Questions Management</h1>
        {activeTab === 'list' && (
          <button 
            onClick={handleAddQuestion}
            className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68] flex items-center transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-1" />
            Add Question
          </button>
        )}
      </div>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="border-b">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('list')}
              className={`px-6 py-3 text-sm font-medium ${activeTab === 'list' ? 'border-b-2 border-[#b98f76] text-[#b98f76]' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Question List
            </button>
            {activeTab === 'form' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'form' ? 'border-b-2 border-[#b98f76] text-[#b98f76]' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {editingQuestion ? 'Edit Question' : 'Add Question'}
              </button>
            )}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'list' && (
            <QuestionList 
              onEditQuestion={handleEditQuestion}
              onAddQuestion={handleAddQuestion}
            />
          )}
          {activeTab === 'form' && (
            <QuestionForm 
              question={editingQuestion} 
              onCancel={handleCancel}
              onSuccess={handleSuccess}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default QuestionsManager