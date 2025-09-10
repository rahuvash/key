// src/pages/AnswerQuestion.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { questionsAPI } from '../services/api/questions';
import { answersAPI } from '../services/api/answers';

const AnswerQuestion = () => {
  const { questionId } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState(null);
  const [formData, setFormData] = useState({
    answers: '',
    respondent: { name: '', email: '' }
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchQuestion();
  }, [questionId]);

  const fetchQuestion = async () => {
    try {
      setIsLoading(true);
      const response = await questionsAPI.getPublicQuestion(questionId);
      setQuestion(response.data.data);
      
      // Initialize form data based on question type
      if (response.data.data.type === 'checkbox') {
        setFormData(prev => ({ ...prev, answers: [] }));
      }
    } catch (err) {
      setError('Question not found or is no longer active');
      console.error('Error fetching question:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('respondent.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        respondent: { ...prev.respondent, [field]: value }
      }));
    } else {
      if (type === 'checkbox') {
        const currentAnswers = Array.isArray(formData.answers) ? formData.answers : [];
        if (checked) {
          setFormData(prev => ({ ...prev, answers: [...currentAnswers, value] }));
        } else {
          setFormData(prev => ({ 
            ...prev, 
            answers: currentAnswers.filter(item => item !== value) 
          }));
        }
      } else {
        setFormData(prev => ({ ...prev, answers: value }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await answersAPI.submitAnswer(questionId, formData);
      setSuccess('Your answer has been submitted successfully!');
      setTimeout(() => {
        navigate('/thank-you');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit answer');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    );
  }

  if (error && !question) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Question Not Found</h1>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="text-center mb-6">
          <img 
            src="https://keybridgeadv.com/wp-content/uploads/2025/04/key_logo_01.svg" 
            alt="KeyBridge Logo" 
            className="h-12 mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-gray-800">Answer Question</h1>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Question Display */}
          <div>
            <label className="block text-lg font-medium text-gray-800 mb-2">
              {question.title}
            </label>
            {question.description && (
              <p className="text-gray-600 text-sm mb-4">{question.description}</p>
            )}
          </div>

          {/* Answer Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Answer {question.isRequired && '*'}
            </label>
            
            {question.type === 'textarea' ? (
              <textarea
                value={formData.answers}
                onChange={handleInputChange}
                required={question.isRequired}
                rows={4}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                placeholder="Type your answer here..."
              />
            ) : question.type === 'radio' ? (
              <div className="space-y-2">
                {question.options.map((option, index) => (
                  <label key={index} className="flex items-center">
                    <input
                      type="radio"
                      name="answers"
                      value={option}
                      onChange={handleInputChange}
                      required={question.isRequired}
                      className="mr-2 text-[#b98f76] focus:ring-[#b98f76]"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            ) : question.type === 'checkbox' ? (
              <div className="space-y-2">
                {question.options.map((option, index) => (
                  <label key={index} className="flex items-center">
                    <input
                      type="checkbox"
                      name="answers"
                      value={option}
                      onChange={handleInputChange}
                      className="mr-2 text-[#b98f76] focus:ring-[#b98f76]"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            ) : question.type === 'select' ? (
              <select
                value={formData.answers}
                onChange={handleInputChange}
                required={question.isRequired}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              >
                <option value="">Select an option</option>
                {question.options.map((option, index) => (
                  <option key={index} value={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                type={question.type}
                value={formData.answers}
                onChange={handleInputChange}
                required={question.isRequired}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                placeholder={`Enter your ${question.type} answer...`}
              />
            )}
          </div>

          {/* Respondent Information */}
          <div className="border-t pt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Your Information (Optional)</h3>
            <div className="grid grid-cols-1 gap-4">
              <input
                type="text"
                name="respondent.name"
                value={formData.respondent.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              />
              <input
                type="email"
                name="respondent.email"
                value={formData.respondent.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 px-4 bg-[#b98f76] text-white rounded-lg hover:bg-[#a57d68] focus:outline-none focus:ring-2 focus:ring-[#b98f76] disabled:opacity-50"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Answer'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AnswerQuestion;