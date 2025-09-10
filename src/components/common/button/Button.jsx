import React from 'react'

function Button({ handleSubmit }) {
  return (
     <button 
                onClick={handleSubmit}
                className="bg-primary text-white px-4 py-2 rounded-sm hover:bg-btn-primary-dark flex items-center"
              >
                <PlusIcon className="h-5 w-5 mr-1" />
                Add Program
              </button>
  )
}

export default Button