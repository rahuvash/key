// src/components/features/programs/ProgramDetails/ProgramDetails.jsx
import { useState, useEffect } from 'react'
import { programsAPI } from '../../../../services/api/programs.js'
import { 
  ArrowLeftIcon, 
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckCircleIcon,
  ClockIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'
import { getCountryFlag } from '../../../../utils/countryFlags.js'

const ProgramDetails = ({ programId, onBack, onEditProgram, onAddStep, onEditStep }) => {
  const [program, setProgram] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('steps')
  
  useEffect(() => {
    if (programId) {
      fetchProgram()
    }
  }, [programId])

  const fetchProgram = async () => {
    try {
      setIsLoading(true)
      const response = await programsAPI.getProgram(programId)
      setProgram(response.data.data)
    } catch (err) {
      setError('Failed to fetch program details')
      console.error('Error fetching program:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleStepCompletion = async (stepId, currentStatus) => {
    try {
      const response = await programsAPI.toggleStepCompletion(programId, stepId)
      setProgram(response.data.data)
    } catch (err) {
      setError('Failed to update step status')
      console.error('Error toggling step completion:', err)
    }
  }

  const handleDeleteStep = async (stepId) => {
    if (window.confirm('Are you sure you want to delete this step?')) {
      try {
        const response = await programsAPI.deleteStep(programId, stepId)
        setProgram(response.data.data)
      } catch (err) {
        setError('Failed to delete step')
        console.error('Error deleting step:', err)
      }
    }
  }

  const calculateProgress = () => {
    if (!program || program.totalSteps === 0) return 0
    return Math.round((program.completedSteps / program.totalSteps) * 100)
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    )
  }

  if (error || !program) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Program Not Found</h1>
        <p className="text-gray-600 mb-4">{error || 'The requested program could not be found.'}</p>
        <button
          onClick={onBack}
          className="text-[#b98f76] hover:text-[#a57d68]"
        >
          ← Back to Programs
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <button 
            onClick={onBack}
            className="text-[#b98f76] hover:text-[#a57d68] mb-2 flex items-center text-sm"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            Back to Programs
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Program Details</h1>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onAddStep(program)}
            className="flex items-center px-3 py-2 bg-[#b98f76] text-white rounded-lg hover:bg-[#a57d68]"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            Add Step
          </button>
          <button
            onClick={() => onEditProgram(program)}
            className="flex items-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            <PencilIcon className="h-4 w-4 mr-1" />
            Edit Program
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
        <div className="bg-gradient-to-r from-[#b98f76] to-[#a57d68] p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">{program.title}</h2>
              <p className="text-blue-100 opacity-90 mt-1">{program.description}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="bg-white bg-opacity-20 px-2 py-1 rounded text-sm text-primary">
                  {getCountryFlag(program.country)} {program.country}
                </span>
                <span className="bg-white bg-opacity-20 px-2 py-1 rounded text-sm text-primary">
                  {program.status.charAt(0).toUpperCase() + program.status.slice(1)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{calculateProgress()}%</div>
              <div className="text-sm opacity-80">Complete</div>
            </div>
          </div>
        </div>
        
        <div className="border-b">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('steps')}
              className={`px-6 py-3 text-sm font-medium ${activeTab === 'steps' ? 'border-b-2 border-[#b98f76] text-[#b98f76]' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Steps ({program.steps.length})
            </button>
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 text-sm font-medium ${activeTab === 'overview' ? 'border-b-2 border-[#b98f76] text-[#b98f76]' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Overview
            </button>
          </nav>
        </div>
        
        <div className="p-6">
          {activeTab === 'steps' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Program Steps</h3>
                <span className="text-sm text-gray-500">
                  {program.completedSteps} of {program.totalSteps} steps completed
                </span>
              </div>
              
              {program.steps.length === 0 ? (
                <div className="text-center py-8">
                  <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">No steps added yet.</p>
                  <button
                    onClick={() => onAddStep(program)}
                    className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68]"
                  >
                    Add First Step
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {program.steps.map((step, index) => (
                    <div key={step._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3 flex-1">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            step.isCompleted 
                              ? 'bg-green-100 text-green-600' 
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {step.isCompleted ? (
                              <CheckCircleIcon className="h-5 w-5" />
                            ) : (
                              <ClockIcon className="h-5 w-5" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-800">{step.name}</h4>
                            {step.description && (
                              <p className="text-gray-600 text-sm mt-1">{step.description}</p>
                            )}
                            <div className="text-xs text-gray-500 mt-2">
                              Step {index + 1} of {program.steps.length}
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => onEditStep(program, step)}
                            className="text-[#b98f76] hover:text-[#a57d68] p-1"
                            title="Edit Step"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteStep(step._id)}
                            className="text-red-600 hover:text-red-900 p-1"
                            title="Delete Step"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-3">
                        <button
                          onClick={() => handleToggleStepCompletion(step._id, step.isCompleted)}
                          className={`text-xs px-3 py-1 rounded-full ${
                            step.isCompleted
                              ? 'bg-green-100 text-green-800 hover:bg-green-200'
                              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                          }`}
                        >
                          {step.isCompleted ? 'Mark Incomplete' : 'Mark Complete'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Program Information</h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">Title</p>
                    <p className="text-gray-900">{program.title}</p>
                  </div>
                  
                  {program.description && (
                    <div>
                      <p className="text-sm text-gray-600">Description</p>
                      <p className="text-gray-900">{program.description}</p>
                    </div>
                  )}
                  
                  <div>
                    <p className="text-sm text-gray-600">Country</p>
                    <p className="text-gray-900">
                      {getCountryFlag(program.country)} {program.country}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="text-gray-900 capitalize">{program.status}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Progress Statistics</h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Steps</p>
                    <p className="text-2xl font-bold text-gray-900">{program.totalSteps}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600">Completed Steps</p>
                    <p className="text-2xl font-bold text-green-600">{program.completedSteps}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600">Completion Rate</p>
                    <p className="text-2xl font-bold text-[#b98f76]">{calculateProgress()}%</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600">Created</p>
                    <p className="text-gray-900">
                      {new Date(program.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProgramDetails