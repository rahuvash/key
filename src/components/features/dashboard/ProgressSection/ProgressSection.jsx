// src/components/features/dashboard/ProgressSection/ProgressSection.jsx
const ProgressSection = () => {
  const progressItems = [
    { label: 'Forms', completed: true },
    { label: 'Online Test', completed: true },
    { label: 'Image Test', completed: true },
    { label: 'Questionnaire', completed: true },
  ]

  return (
    <div>
      {progressItems.map((item, index) => (
        <div key={index} className="flex items-center mb-3">
          <div className={`w-5 h-5 rounded-full border-2 ${item.completed ? 'bg-blue-500 border-blue-500' : 'border-gray-300'} flex items-center justify-center mr-3`}>
            {item.completed && <span className="text-white text-xs">✓</span>}
          </div>
          <span className="text-gray-700">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export default ProgressSection