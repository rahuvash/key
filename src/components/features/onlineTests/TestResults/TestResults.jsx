// src/components/features/onlineTests/TestResults/TestResults.jsx
import { useState, useEffect } from 'react'
import { onlineTestsAPI } from '../../../../services/api/onlineTests'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'

const TestResults = ({ testId, onBack }) => {
  const [results, setResults] = useState([])
  const [test, setTest] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchResults()
  }, [testId])

  const fetchResults = async () => {
    try {
      setIsLoading(true)
      // Only fetch results since your backend doesn't have a separate test endpoint
      const resultsResponse = await onlineTestsAPI.getTestResults(testId)
      
      setResults(resultsResponse.data.data)
      
      // Since each test is assigned to one client, we can get test info from the first result
      if (resultsResponse.data.data.length > 0) {
        setTest({
          title: resultsResponse.data.data[0].test?.title || 'Unknown Test',
          questions: resultsResponse.data.data[0].test?.questions || []
        })
      }
    } catch (err) {
      setError('Failed to fetch test results')
      console.error('Error fetching test results:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString()
  }

  const getScoreColor = (percentage) => {
    if (percentage >= 90) return 'text-green-600'
    if (percentage >= 70) return 'text-blue-600'
    if (percentage >= 50) return 'text-yellow-600'
    return 'text-red-600'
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
          className="flex items-center text-[#b98f76] hover:text-[#a57d68] mr-4"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-1" />
          Back
        </button>
        <h2 className="text-2xl font-bold text-gray-800">
          Test Results: {test?.title || 'Unknown Test'}
        </h2>
      </div>

      {results.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <p className="text-gray-500">No results available yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Summary Statistics - Simplified for single client */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Test Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-gray-800">{results.length}</div>
                <div className="text-sm text-gray-600">Total Attempts</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">
                  {results.filter(r => r.passed).length}
                </div>
                <div className="text-sm text-green-600">Passed</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-red-600">
                  {results.filter(r => !r.passed).length}
                </div>
                <div className="text-sm text-red-600">Failed</div>
              </div>
            </div>
          </div>

          {/* Individual Results */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <h3 className="text-lg font-semibold text-gray-800 p-6 border-b">Test Attempts</h3>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Attempt Date
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Score
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Percentage
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Time Spent
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {results.map((result, index) => (
                    <tr key={result._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(result.completedAt || result.createdAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {result.totalScore} / {result.maxScore}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <span className={getScoreColor(result.percentage)}>
                          {result.percentage.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          result.passed 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {result.passed ? 'Passed' : 'Failed'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {Math.floor(result.timeSpent / 60)}m {result.timeSpent % 60}s
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detailed Results for Each Attempt */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <h3 className="text-lg font-semibold text-gray-800 p-6 border-b">Detailed Results</h3>
            
            <div className="p-6 space-y-6">
              {results.map((result, index) => (
                <div key={result._id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold text-gray-800">
                      Attempt {index + 1} - {formatDate(result.completedAt || result.createdAt)}
                    </h4>
                    <div className="text-sm">
                      <span className={getScoreColor(result.percentage)}>
                        Score: {result.totalScore}/{result.maxScore} ({result.percentage.toFixed(1)}%)
                      </span>
                      <span className={`ml-3 px-2 py-1 rounded text-xs font-medium ${
                        result.passed 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {result.passed ? 'PASSED' : 'FAILED'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {result.answers && result.answers.map((answer, aIndex) => (
                      <div 
                        key={aIndex} 
                        className={`border-l-4 pl-3 ${answer.isCorrect ? 'border-green-500' : 'border-red-500'}`}
                      >
                        <div className="font-medium">Question {aIndex + 1}</div>
                        <div className="text-sm text-gray-600">
                          Selected: {answer.selectedOptions?.join(', ') || 'No answer'}
                        </div>
                        {/* {!answer.isCorrect && (
                          <div className="text-sm text-green-600">
                            Correct Answer: {answer.correctOptions?.join(', ') || 'Not available'}
                          </div>
                        )} */}
                        <div className="text-sm">
                          Points: {answer.pointsEarned || 0} / {answer.maxPoints || 1}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TestResults