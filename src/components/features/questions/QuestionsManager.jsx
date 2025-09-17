// src/components/features/questions/QuestionsManager (updated)
import { useState } from 'react'
import QuestionList from './QuestionList/QuestionList'
import QuestionForm from './QuestionForm/QuestionForm'
import QuestionAnswers from './QuestionAnswers/QuestionAnswers'
import { PlusIcon } from '@heroicons/react/24/outline'

const QuestionsManager = () => {
  const [activeTab, setActiveTab] = useState('list')
  const [editingQuestion, setEditingQuestion] = useState(null)
  const [viewingQuestionId, setViewingQuestionId] = useState(null)

  const handleEditQuestion = (question) => {
    setEditingQuestion(question)
    setActiveTab('form')
  }

  const handleViewAnswers = (questionId) => {
    setViewingQuestionId(questionId)
    setActiveTab('answers')
  }

  const handleCancelEdit = () => {
    setEditingQuestion(null)
    setActiveTab('list')
  }

  const handleBackFromAnswers = () => {
    setViewingQuestionId(null)
    setActiveTab('list')
  }

  const handleSuccess = () => {
    setEditingQuestion(null)
    setActiveTab('list')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Question Management</h1>
        {activeTab === 'list' && (
          <button 
            onClick={() => setActiveTab('form')}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-1" />
            Add New Question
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
              Question List
            </button>
            {activeTab === 'form' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'form' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {editingQuestion ? 'Edit Question' : 'Create Question'}
              </button>
            )}
            {/* {activeTab === 'answers' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'answers' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                View Answers
              </button>
            )} */}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'list' && (
            <QuestionList 
              onEditQuestion={handleEditQuestion}
              onViewAnswers={handleViewAnswers}
            />
          )}
          {activeTab === 'form' && (
            <QuestionForm 
              question={editingQuestion} 
              onCancel={handleCancelEdit}
              onSuccess={handleSuccess}
            />
          )}
          {activeTab === 'answers' && (
            <QuestionAnswers 
              questionId={viewingQuestionId}
              onBack={handleBackFromAnswers}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default QuestionsManager