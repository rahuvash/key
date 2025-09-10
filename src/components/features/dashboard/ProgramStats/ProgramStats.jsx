// src/components/features/dashboard/ProgramStats/ProgramStats.jsx
import { useState, useEffect } from 'react';
import { programsAPI } from '../../../../services/api/programs';
import { ClipboardDocumentListIcon } from '@heroicons/react/24/outline';

const ProgramStats = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProgramStats();
  }, []);

  const fetchProgramStats = async () => {
    try {
      // Since we don't have a specific stats endpoint, we'll calculate from programs
      const response = await programsAPI.getPrograms({ limit: 100 });
      const programs = response.data.data;
      
      const totalPrograms = programs.length;
      const activePrograms = programs.filter(p => p.status === 'active').length;
      const draftPrograms = programs.filter(p => p.status === 'draft').length;
      
      const totalSteps = programs.reduce((sum, program) => sum + program.totalSteps, 0);
      const completedSteps = programs.reduce((sum, program) => sum + program.completedSteps, 0);
      
      setStats({
        totalPrograms,
        activePrograms,
        draftPrograms,
        totalSteps,
        completedSteps
      });
    } catch (err) {
      setError('Failed to load program statistics');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Program Statistics</h2>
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
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Program Statistics</h2>
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Program Statistics</h2>
        <ClipboardDocumentListIcon className="h-6 w-6 text-[#b98f76]" />
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-2xl font-bold text-blue-800">{stats.totalPrograms}</h3>
          <p className="text-blue-600 text-sm">Total Programs</p>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="text-2xl font-bold text-green-800">{stats.activePrograms}</h3>
          <p className="text-green-600 text-sm">Active Programs</p>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="text-2xl font-bold text-yellow-800">{stats.draftPrograms}</h3>
          <p className="text-yellow-600 text-sm">Draft Programs</p>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg">
          <h3 className="text-2xl font-bold text-purple-800">{stats.totalSteps}</h3>
          <p className="text-purple-600 text-sm">Total Steps</p>
        </div>
      </div>

      {stats.totalSteps > 0 && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Overall Completion</span>
            <span>{Math.round((stats.completedSteps / stats.totalSteps) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-[#b98f76] h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.round((stats.completedSteps / stats.totalSteps) * 100)}%` }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-2">
            {stats.completedSteps} of {stats.totalSteps} steps completed across all programs
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgramStats;