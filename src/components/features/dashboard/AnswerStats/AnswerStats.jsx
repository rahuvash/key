// src/components/features/dashboard/AnswerStats/AnswerStats.jsx
import { useState, useEffect } from 'react';
import { answersAPI } from '../../../../services/api/answers';

const AnswerStats = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnswerStats();
  }, []);

  const fetchAnswerStats = async () => {
    try {
      const response = await answersAPI.getAnswerStats();
      setStats(response.data.data);
    } catch (err) {
        console.error('Error fetching answer statistics:', err);
      setError('Failed to load answer statistics');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Answer Statistics</h2>
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Answer Statistics</h2>
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Answer Statistics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-2xl font-bold text-blue-800">{stats.totalAnswers}</h3>
          <p className="text-blue-600 text-sm">Total Answers</p>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="text-2xl font-bold text-green-800">{stats.recentAnswers}</h3>
          <p className="text-green-600 text-sm">Answers (Last 7 Days)</p>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg">
          <h3 className="text-2xl font-bold text-purple-800">
            {stats.answersByQuestion.length}
          </h3>
          <p className="text-purple-600 text-sm">Active Questions</p>
        </div>
      </div>

      {stats.answersByQuestion.length > 0 && (
        <div>
          <h3 className="text-md font-medium text-gray-700 mb-3">Top Questions</h3>
          <div className="space-y-2">
            {stats.answersByQuestion.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Question {index + 1}</span>
                <span className="text-sm font-medium text-gray-800">{item.count} answers</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnswerStats;