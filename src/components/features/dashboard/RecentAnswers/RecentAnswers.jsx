// src/components/features/dashboard/RecentAnswers/RecentAnswers.jsx
import { useState, useEffect } from 'react';
import { answersAPI } from '../../../../services/api/answers';
import { Link } from 'react-router-dom';
import { DocumentTextIcon, UserIcon, CalendarIcon } from '@heroicons/react/24/outline';

const RecentAnswers = () => {
  const [answers, setAnswers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecentAnswers();
  }, []);

  const fetchRecentAnswers = async () => {
    try {
      const response = await answersAPI.getUserAnswers({ limit: 5 });
      setAnswers(response.data.data);
    } catch (err) {
      setError('Failed to load recent answers');
    } finally {
      setIsLoading(false);
    }
  };

  const formatAnswer = (answer, questionType) => {
    if (Array.isArray(answer)) {
      return answer.join(', ');
    }
    if (typeof answer === 'string' && answer.length > 100) {
      return answer.substring(0, 100) + '...';
    }
    return answer || 'No answer provided';
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Answers</h2>
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Recent Answers</h2>
        <Link 
          to="/questions" 
          className="text-[#b98f76] hover:text-[#a57d68] text-sm font-medium"
        >
          View All Answers
        </Link>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {answers.length === 0 ? (
        <div className="text-center py-8">
          <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No answers yet. Share your question links to collect responses.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {answers.map((answer) => (
            <div key={answer._id} className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
              <div className="w-10 h-10 bg-[#b98f76] rounded-full flex items-center justify-center text-white font-medium flex-shrink-0">
                {answer.respondent?.name?.charAt(0) || 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {answer.respondent?.name || 'Anonymous'}
                  </p>
                  <span className="text-xs text-gray-500 flex items-center">
                    <CalendarIcon className="h-3 w-3 mr-1" />
                    {new Date(answer.submittedAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-1">
                  Answered: {answer.question?.title}
                </p>
                <p className="text-sm text-gray-800 bg-gray-50 p-2 rounded">
                  {formatAnswer(answer.answers, answer.question?.type)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentAnswers;