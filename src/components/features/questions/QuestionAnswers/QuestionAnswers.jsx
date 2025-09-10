// src/components/features/questions/QuestionAnswers/QuestionAnswers.jsx
import { useState, useEffect } from 'react'
import { answersAPI } from '../../../../services/api/answers'
import { questionsAPI } from '../../../../services/api/questions'
import { ArrowLeftIcon, DocumentTextIcon, UserIcon, CalendarIcon } from '@heroicons/react/24/outline'

const QuestionAnswers = ({ questionId, onBack }) => {
  const [question, setQuestion] = useState(null)
  const [answers, setAnswers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (questionId) {
      fetchQuestionAndAnswers()
    }
  }, [questionId])

  const fetchQuestionAndAnswers = async () => {
    try {
      setIsLoading(true)
      
      // Fetch question details
      const questionResponse = await questionsAPI.getQuestion(questionId)
      setQuestion(questionResponse.data.data)
      
      // Fetch answers
      const answersResponse = await answersAPI.getQuestionAnswers(questionId)
      setAnswers(answersResponse.data.data)
    } catch (err) {
      setError('Failed to fetch question answers')
      console.error('Error fetching question answers:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const formatAnswer = (answer, questionType) => {
    if (Array.isArray(answer)) {
      return answer.join(', ')
    }
    return answer || 'No answer provided'
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center mb-6">
        <button
          onClick={onBack}
          className="text-[#b98f76] hover:text-[#a57d68] mr-4"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Question Answers</h2>
      </div>

      {question && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{question.title}</h3>
          {question.description && (
            <p className="text-gray-600 mb-4">{question.description}</p>
          )}
          <div className="flex flex-wrap gap-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {question.category}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              {question.type}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              question.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {question.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-800">
            Answers ({answers.length})
          </h3>
        </div>

        {answers.length === 0 ? (
          <div className="text-center py-12">
            <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No answers yet for this question.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {answers.map((answer, index) => (
              <div key={answer._id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-[#b98f76] rounded-full flex items-center justify-center text-white font-medium">
                      {answer.respondent?.name?.charAt(0) || 'A'}
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">
                        {answer.respondent?.name || 'Anonymous'}
                      </p>
                      {answer.respondent?.email && (
                        <p className="text-sm text-gray-500">{answer.respondent.email}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 flex items-center">
                    <CalendarIcon className="h-4 w-4 mr-1" />
                    {new Date(answer.submittedAt).toLocaleString()}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Answer:</h4>
                  <p className="text-gray-900">
                    {formatAnswer(answer.answers, question?.type)}
                  </p>
                </div>

                {answer.metadata && (
                  <div className="mt-3 text-xs text-gray-500">
                    <p>IP: {answer.metadata.ipAddress}</p>
                    <p>Device: {answer.metadata.userAgent}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default QuestionAnswers