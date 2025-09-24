// src/components/features/questions/QuestionList/QuestionList.jsx
import { useState, useEffect } from "react";
import { questionsAPI } from "../../../../services/api/questions";
import {
  PencilIcon,
  TrashIcon,
  PlusIcon,
  CheckCircleIcon,
  XCircleIcon,
  MagnifyingGlassIcon,
  EllipsisVerticalIcon,
  PhotoIcon,
  VideoCameraIcon,
  DocumentTextIcon,
  FunnelIcon
} from "@heroicons/react/24/outline";

const QuestionList = ({ onEditQuestion, onAddQuestion }) => {
  const [questions, setQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [programFilter, setProgramFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });
  const [actionMenuOpen, setActionMenuOpen] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const statusOptions = [
    { value: "", label: "All Status" },
    { value: "Active", label: "Active" },
    { value: "Inactive", label: "Inactive" }
  ];

  const typeOptions = [
    { value: "", label: "All Types" },
    { value: "mcq", label: "MCQ" },
    { value: "image-test", label: "Image Test" },
    { value: "video-test", label: "Video Test" }
  ];

  useEffect(() => {
    fetchQuestions();
  }, [pagination.page, categoryFilter, programFilter, statusFilter, typeFilter]);

  const fetchQuestions = async () => {
    try {
      setIsLoading(true);
      const params = {
        page: pagination.page,
        limit: pagination.limit,
      };

      if (searchTerm) {
        params.search = searchTerm;
      }

      if (categoryFilter) {
        params.category = categoryFilter;
      }

      if (programFilter) {
        params.program = programFilter;
      }

      if (statusFilter) {
        params.isActive = statusFilter === "Active";
      }

      if (typeFilter) {
        params.type = typeFilter;
      }

      const response = await questionsAPI.getQuestions(params);
      setQuestions(response.data.data);
      setPagination((prev) => ({
        ...prev,
        total: response.data.pagination.total,
        pages: response.data.pagination.pages,
      }));
    } catch (err) {
      setError("Failed to fetch questions");
      console.error("Error fetching questions:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter') {
      fetchQuestions();
    }
  };

  const handleCategoryFilterChange = (category) => {
    setCategoryFilter(category);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleProgramFilterChange = (program) => {
    setProgramFilter(program);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleTypeFilterChange = (type) => {
    setTypeFilter(type);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setCategoryFilter('');
    setProgramFilter('');
    setStatusFilter('');
    setTypeFilter('');
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleDeleteQuestion = async (id) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      try {
        await questionsAPI.deleteQuestion(id);
        fetchQuestions();
      } catch (err) {
        setError("Failed to delete question");
        console.error("Error deleting question:", err);
      }
    }
    setActionMenuOpen(null);
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const response = await questionsAPI.toggleQuestionStatus(id);
      setQuestions(
        questions.map((q) => (q._id === id ? response.data.data : q))
      );
    } catch (err) {
      setError("Failed to update question status");
      console.error("Error toggling question status:", err);
    }
    setActionMenuOpen(null);
  };

  const toggleActionMenu = (questionId) => {
    setActionMenuOpen(actionMenuOpen === questionId ? null : questionId);
  };

  const getStatusBadgeColor = (status) => {
    const colors = {
      active: "bg-green-100 text-green-800",
      inactive: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'mcq':
        return <DocumentTextIcon className="h-4 w-4 mr-1" />;
      case 'image-test':
        return <PhotoIcon className="h-4 w-4 mr-1" />;
      case 'video-test':
        return <VideoCameraIcon className="h-4 w-4 mr-1" />;
      default:
        return <DocumentTextIcon className="h-4 w-4 mr-1" />;
    }
  };

  const getTypeBadgeColor = (type) => {
    switch (type) {
      case 'mcq':
        return 'bg-blue-100 text-blue-800';
      case 'image-test':
        return 'bg-green-100 text-green-800';
      case 'video-test':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeDisplayName = (type) => {
    switch (type) {
      case 'mcq':
        return 'MCQ';
      case 'image-test':
        return 'Image Test';
      case 'video-test':
        return 'Video Test';
      default:
        return type;
    }
  };

  // Extract unique categories and programs for filters
  const categories = [
    { value: "", label: "All Categories" },
    ...Array.from(new Set(questions.map((q) => q.category).filter(Boolean)))
      .map(category => ({ value: category, label: category }))
  ];
  
  const programs = [
    { value: "", label: "All Programs" },
    ...Array.from(new Set(questions.map((q) => q.program).filter(Boolean)))
      .map(program => ({ value: program, label: program }))
  ];

  const hasActiveFilters = searchTerm || categoryFilter || programFilter || statusFilter || typeFilter;

  if (isLoading && questions.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
        <button 
          onClick={fetchQuestions}
          className="ml-4 bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-800">All Questions</h2>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-none">
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={handleSearch}
              onKeyPress={handleSearchSubmit}
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] w-full text-sm"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <button 
              onClick={fetchQuestions}
              className="absolute right-2 top-1.5 bg-[#b98f76] text-white p-1 rounded hover:bg-[#a57d68]"
              title="Search"
            >
              <MagnifyingGlassIcon className="h-3 w-3" />
            </button>
          </div>

          {/* Filters Toggle Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center px-4 py-2 border rounded-lg text-sm ${
              showFilters ? 'bg-[#b98f76] text-white' : 'bg-white text-gray-700'
            } hover:bg-[#a57d68] hover:text-white transition-colors`}
          >
            <FunnelIcon className="h-4 w-4 mr-2" />
            Filters
            {hasActiveFilters && (
              <span className="ml-2 bg-red-500 text-white rounded-full px-2 py-1 text-xs">
                Active
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-700">Filters</h3>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-[#b98f76] hover:text-[#a57d68]"
              >
                Clear all
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Question Type</label>
              <select
                value={typeFilter}
                onChange={(e) => handleTypeFilterChange(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] text-sm"
              >
                {typeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => handleStatusFilterChange(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] text-sm"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => handleCategoryFilterChange(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] text-sm"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Program Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Program</label>
              <select
                value={programFilter}
                onChange={(e) => handleProgramFilterChange(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76] text-sm"
              >
                {programs.map((program) => (
                  <option key={program.value} value={program.value}>
                    {program.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {questions.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 mb-4">
            {hasActiveFilters 
              ? "No questions match your filters." 
              : "No questions found. Create your first question!"
            }
          </div>
          <button
            onClick={onAddQuestion}
            className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68] flex items-center mx-auto"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            Add Question
          </button>
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="mt-2 text-[#b98f76] hover:text-[#a57d68] text-sm"
            >
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Summary Stats */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div>
                <span className="font-medium">Total:</span> {pagination.total} questions
              </div>
              {typeFilter && (
                <div>
                  <span className="font-medium">Type:</span> {typeOptions.find(t => t.value === typeFilter)?.label}
                </div>
              )}
              {categoryFilter && (
                <div>
                  <span className="font-medium">Category:</span> {categoryFilter}
                </div>
              )}
              {programFilter && (
                <div>
                  <span className="font-medium">Program:</span> {programFilter}
                </div>
              )}
              {statusFilter && (
                <div>
                  <span className="font-medium">Status:</span> {statusFilter}
                </div>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Program
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Points
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Required
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {questions.map((question) => (
                  <tr key={question._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      <div className="flex items-center">
                        {getTypeIcon(question.type)}
                        {question.title}
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeBadgeColor(question.type)}`}>
                        {getTypeIcon(question.type)}
                        {getTypeDisplayName(question.type)}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button
                        onClick={() => handleToggleStatus(question._id, question.isActive)}
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(
                          question.isActive ? "active" : "inactive"
                        )} hover:opacity-80 transition-opacity`}
                      >
                        {question.isActive ? (
                          <>
                            <CheckCircleIcon className="h-4 w-4 mr-1" />
                            Active
                          </>
                        ) : (
                          <>
                            <XCircleIcon className="h-4 w-4 mr-1" />
                            Inactive
                          </>
                        )}
                      </button>
                    </td>
                   
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {question.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {question.program ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          {question.program}
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {question.points}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {question.isRequired ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          No
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(question.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 relative">
                      <button
                        onClick={() => toggleActionMenu(question._id)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                      >
                        <EllipsisVerticalIcon className="h-5 w-5" />
                      </button>

                      {actionMenuOpen === question._id && (
                        <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg z-10 border">
                          <div className="py-1">
                            <button
                              onClick={() => {
                                onEditQuestion(question);
                                setActionMenuOpen(null);
                              }}
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                            >
                              <PencilIcon className="h-4 w-4 mr-2" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteQuestion(question._id)}
                              className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left"
                            >
                              <TrashIcon className="h-4 w-4 mr-2" />
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex flex-col sm:flex-row justify-between items-center mt-6 space-y-4 sm:space-y-0">
              <div className="text-sm text-gray-700">
                Showing {(pagination.page - 1) * pagination.limit + 1} to{" "}
                {Math.min(pagination.page * pagination.limit, pagination.total)}{" "}
                of {pagination.total} results
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
                  disabled={pagination.page === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                
                {/* Page Numbers */}
                <div className="flex space-x-1">
                  {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                    let pageNum;
                    if (pagination.pages <= 5) {
                      pageNum = i + 1;
                    } else if (pagination.page <= 3) {
                      pageNum = i + 1;
                    } else if (pagination.page >= pagination.pages - 2) {
                      pageNum = pagination.pages - 4 + i;
                    } else {
                      pageNum = pagination.page - 2 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPagination((prev) => ({ ...prev, page: pageNum }))}
                        className={`px-3 py-2 border rounded-lg text-sm ${
                          pagination.page === pageNum
                            ? 'bg-[#b98f76] text-white border-[#b98f76]'
                            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                        } transition-colors`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                
                <button
                  onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
                  disabled={pagination.page === pagination.pages}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default QuestionList;