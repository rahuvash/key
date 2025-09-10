// src/components/features/programs/Programs
import { useState } from 'react'
import ProgramList from './ProgramList/ProgramList'
import ProgramForm from './ProgramForm/ProgramForm'
import ProgramDetails from './ProgramDetails/ProgramDetails'
import StepForm from './StepForm/StepForm'
import { PlusIcon } from '@heroicons/react/24/outline'

const Programs = () => {
  const [activeTab, setActiveTab] = useState('list')
  const [editingProgram, setEditingProgram] = useState(null)
  const [selectedProgramId, setSelectedProgramId] = useState(null)
  const [editingStep, setEditingStep] = useState(null)
  const [selectedProgramForStep, setSelectedProgramForStep] = useState(null)

  const handleEditProgram = (program) => {
    setEditingProgram(program)
    setActiveTab('form')
  }

  const handleViewDetails = (programId) => {
    setSelectedProgramId(programId)
    setActiveTab('details')
  }

  const handleAddStep = (program) => {
    setSelectedProgramForStep(program)
    setEditingStep(null)
    setActiveTab('step-form')
  }

  const handleEditStep = (program, step) => {
    setSelectedProgramForStep(program)
    setEditingStep(step)
    setActiveTab('step-form')
  }

  const handleCancel = () => {
    setEditingProgram(null)
    setSelectedProgramId(null)
    setEditingStep(null)
    setSelectedProgramForStep(null)
    setActiveTab('list')
  }

  const handleSuccess = () => {
    setEditingProgram(null)
    setSelectedProgramId(null)
    setEditingStep(null)
    setSelectedProgramForStep(null)
    setActiveTab('list')
  }

  const handleAddProgram = () => {
    setEditingProgram(null)
    setActiveTab('form')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Programs Management</h1>
        {activeTab === 'list' && (
          <button 
            onClick={handleAddProgram}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-btn-primary-dark flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-1" />
            Add Program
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
              Program List
            </button>
            {activeTab === 'form' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'form' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {editingProgram ? 'Edit Program' : 'Add Program'}
              </button>
            )}
            {activeTab === 'details' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'details' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Program Details
              </button>
            )}
            {activeTab === 'step-form' && (
              <button
                className={`px-6 py-3 text-sm font-medium ${activeTab === 'step-form' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {editingStep ? 'Edit Step' : 'Add Step'}
              </button>
            )}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'list' && (
            <ProgramList 
              onEditProgram={handleEditProgram}
              onViewDetails={handleViewDetails}
              onAddProgram={handleAddProgram}
            />
          )}
          {activeTab === 'form' && (
            <ProgramForm 
              program={editingProgram} 
              onCancel={handleCancel}
              onSuccess={handleSuccess}
            />
          )}
          {activeTab === 'details' && (
            <ProgramDetails 
              programId={selectedProgramId}
              onBack={handleCancel}
              onEditProgram={handleEditProgram}
              onAddStep={handleAddStep}
              onEditStep={handleEditStep}
            />
          )}
          {activeTab === 'step-form' && (
            <StepForm 
              programId={selectedProgramForStep?._id}
              step={editingStep}
              onCancel={handleCancel}
              onSuccess={handleSuccess}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default Programs