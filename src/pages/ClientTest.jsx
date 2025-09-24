// src/pages/ClientTest.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { onlineTestsAPI } from '../services/api/onlineTests'

const ClientTest = () => {
  const { testId } = useParams()
  const navigate = useNavigate()
  const [test, setTest] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [testStarted, setTestStarted] = useState(false)
  const [testInstructions, setTestInstructions] = useState(true)

  useEffect(() => {
    fetchTest()
  }, [testId])

  useEffect(() => {
    if (testStarted && test && test.timeLimit > 0) {
      setTimeLeft(test.timeLimit * 60)
      
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer)
            handleSubmit()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      
      return () => clearInterval(timer)
    }
  }, [testStarted, test])

  const fetchTest = async () => {
    try {
      setIsLoading(true)
      const response = await onlineTestsAPI.getTestForClient(testId)
      setTest(response.data.data)
      
      // Initialize answers object with empty arrays
      const initialAnswers = {}
      if (response.data.data.questions && response.data.data.questions.length > 0) {
        response.data.data.questions.forEach((_, index) => {
          initialAnswers[index] = []
        })
      }
      setAnswers(initialAnswers)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load test')
      console.error('Error fetching test:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleStartTest = () => {
    setTestInstructions(false)
    setTestStarted(true)
  }

  const handleAnswerChange = (questionIndex, option) => {
    setAnswers(prev => {
      const newAnswers = { ...prev }
      // For all question types (single choice), replace the array with the selected option
      newAnswers[questionIndex] = [option]
      return newAnswers
    })
  }

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)
      
      // Validate that all questions are answered
      const unansweredQuestions = Object.entries(answers).filter(([_, selectedOptions]) => 
        selectedOptions.length === 0
      )
      
      if (unansweredQuestions.length > 0) {
        const confirmSubmit = window.confirm(
          `You have ${unansweredQuestions.length} unanswered questions. Are you sure you want to submit?`
        )
        if (!confirmSubmit) {
          setIsSubmitting(false)
          return
        }
      }
      
      const formattedAnswers = test.questions.map((q, index) => ({
        questionId: q.question._id,
        selectedOptions: answers[index] || []
      }))
      
      const timeSpent = test.timeLimit > 0 ? (test.timeLimit * 60) - timeLeft : 0
      
      await onlineTestsAPI.submitTest(testId, {
        answers: formattedAnswers,
        timeSpent
      })
      
      navigate('/thank-you', { 
        state: { 
          message: 'Test submitted successfully!',
          showResults: test.showResults
        } 
      })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit test')
      setIsSubmitting(false)
    }
  }

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h2 className="text-xl font-semibold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68]"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!test) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Test Not Found</h2>
          <p className="text-gray-600">The test you're looking for doesn't exist or has expired.</p>
        </div>
      </div>
    )
  }

  // Check if test has questions
  if (!test.questions || test.questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">No Questions Available</h2>
          <p className="text-gray-600">This test doesn't contain any questions.</p>
        </div>
      </div>
    )
  }

  // Show test instructions before starting
  if (testInstructions) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">{test.title}</h1>
            
            {test.description && (
              <p className="text-gray-600 mb-6 text-lg">{test.description}</p>
            )}
            
            <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Test Instructions</h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-[#b98f76] text-white rounded-full p-2 mr-3 mt-1">
                    <span className="text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Total Questions</h3>
                    <p className="text-gray-600">{test.questions.length} questions</p>
                  </div>
                </div>
                
                {test.timeLimit > 0 && (
                  <div className="flex items-start">
                    <div className="bg-[#b98f76] text-white rounded-full p-2 mr-3 mt-1">
                      <span className="text-sm font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Time Limit</h3>
                      <p className="text-gray-600">{test.timeLimit} minutes</p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-start">
                  <div className="bg-[#b98f76] text-white rounded-full p-2 mr-3 mt-1">
                    <span className="text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Question Types</h3>
                    <p className="text-gray-600">Multiple Choice Questions (MCQ), Image Tests, Video Tests</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-[#b98f76] text-white rounded-full p-2 mr-3 mt-1">
                    <span className="text-sm font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Navigation</h3>
                    <p className="text-gray-600">Use Next/Previous buttons or question navigation to move between questions</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-[#b98f76] text-white rounded-full p-2 mr-3 mt-1">
                    <span className="text-sm font-bold">5</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Submission</h3>
                    <p className="text-gray-600">Review all answers before submitting. Once submitted, you cannot change your answers.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <button
                onClick={handleStartTest}
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 text-lg font-semibold"
              >
                Start Test
              </button>
              
              <div className="text-sm text-gray-500">
                Once you start, the timer will begin{test.timeLimit > 0 ? ` (${test.timeLimit} minutes)` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Show test content after starting
  const currentQ = test.questions[currentQuestion]?.question

  // Check if current question exists
  if (!currentQ) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h2 className="text-xl font-semibold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600">Question not found. Please try refreshing the page.</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68] mt-4"
          >
            Refresh Page
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">{test.title}</h1>
            {test.timeLimit > 0 && (
              <div className={`text-lg font-semibold ${
                timeLeft < 300 ? 'text-red-600' : 'text-gray-600'
              }`}>
                Time Left: {formatTime(timeLeft)}
              </div>
            )}
          </div>
          
          {test.description && (
            <p className="text-gray-600 mb-6">{test.description}</p>
          )}
          
          <div className="bg-gray-100 p-4 rounded-lg mb-6">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600">
                Question {currentQuestion + 1} of {test.questions.length}
              </div>
              <div className="text-sm text-gray-600">
                Passing Score: {test.passingThreshold}%
              </div>
              <div className="text-sm text-gray-600">
                Answered: {Object.values(answers).filter(arr => arr.length > 0).length}/{test.questions.length}
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-[#b98f76] h-2 rounded-full" 
                style={{ width: `${((currentQuestion + 1) / test.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            {currentQ.title}
          </h2>
          
          {currentQ.description && (
            <p className="text-gray-600 mb-6">{currentQ.description}</p>
          )}
          
          {/* Render media based on question type */}
          {currentQ.type === 'image-test' && currentQ.imageUrl && (
            <div className="bg-gray-100 p-4 rounded-lg mb-6">
              <img 
                src={currentQ.imageUrl} 
                alt="Question image" 
                className="max-w-full h-auto mx-auto rounded-lg max-h-96"
              />
            </div>
          )}
          
          {currentQ.type === 'video-test' && currentQ.videoUrl && (
            <div className="bg-gray-100 p-4 rounded-lg mb-6">
              <video 
                src={currentQ.videoUrl} 
                controls
                className="max-w-full h-auto mx-auto rounded-lg max-h-96"
              />
              {currentQ.videoDuration && (
                <p className="text-sm text-gray-600 text-center mt-2">
                  Video duration: {Math.floor(currentQ.videoDuration / 60)}:
                  {(currentQ.videoDuration % 60).toString().padStart(2, '0')}
                </p>
              )}
            </div>
          )}
          
          {/* Render MCQ options for ALL question types */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700 mb-3">
              Choose the correct answer:
            </p>
            {currentQ.options && currentQ.options.map((option, index) => (
              <label key={index} className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="radio"
                  name={`question-${currentQuestion}`}
                  value={option.text}
                  checked={(answers[currentQuestion] || []).includes(option.text)}
                  onChange={(e) => handleAnswerChange(currentQuestion, option.text)}
                  className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76] border-gray-300"
                />
                <span className="ml-3 text-gray-700">{option.text}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 disabled:opacity-50"
          >
            Previous
          </button>
          
          {currentQuestion < test.questions.length - 1 ? (
            <button
              onClick={() => setCurrentQuestion(prev => prev + 1)}
              className="bg-[#b98f76] text-white px-6 py-2 rounded-lg hover:bg-[#a57d68]"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Test'}
            </button>
          )}
        </div>

        {/* Question navigation dots */}
        {test.questions && test.questions.length > 0 && (
          <div className="flex justify-center mt-6 space-x-2">
            {test.questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`h-3 w-3 rounded-full ${
                  index === currentQuestion 
                    ? 'bg-[#b98f76]' 
                    : answers[index] && answers[index].length > 0 
                      ? 'bg-green-500' 
                      : 'bg-gray-300'
                }`}
                title={`Question ${index + 1} ${answers[index] && answers[index].length > 0 ? '(Answered)' : '(Unanswered)'}`}
              />
            ))}
          </div>
        )}

        {/* Quick navigation panel */}
        {test.questions && test.questions.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-4 mt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Question Navigation</h3>
            <div className="grid grid-cols-5 gap-2">
              {test.questions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`p-2 rounded text-sm ${
                    index === currentQuestion
                      ? 'bg-[#b98f76] text-white'
                      : answers[index] && answers[index].length > 0
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  } hover:bg-[#a57d68] hover:text-white transition-colors`}
                  title={`Question ${index + 1}: ${question.question.type}`}
                >
                  {index + 1}
                  <span className="block text-xs mt-1">
                    {question.question.type === 'mcq' ? '📝' : 
                     question.question.type === 'image-test' ? '🖼️' : '🎥'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ClientTest