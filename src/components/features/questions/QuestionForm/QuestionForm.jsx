// src/components/features/questions/QuestionForm/QuestionForm.jsx
import { useState, useEffect } from "react";
import { XMarkIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { questionsAPI } from "../../../../services/api/questions";
import { categoriesAPI } from "../../../../services/api/categories";
import { programsAPI } from "../../../../services/api/programs";

const QuestionForm = ({ question, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    program: "",
    type: "mcq",
    options: [
      { text: "", isCorrect: false },
      { text: "", isCorrect: false },
    ],
    isRequired: false,
    points: 1,
  });
  const [categories, setCategories] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFormData();
  }, []);

  useEffect(() => {
    if (question) {
      setFormData({
        title: question.title || "",
        description: question.description || "",
        category: question.category || "",
        program: question.program || "",
        type: question.type || "mcq",
        options:
          question.options && question.options.length > 0
            ? question.options.map((opt) =>
                typeof opt === "string" ? { text: opt, isCorrect: false } : opt
              )
            : [
                { text: "", isCorrect: false },
                { text: "", isCorrect: false },
              ],
        isRequired: question.isRequired || false,
        points: question.points || 1,
      });
    }
  }, [question]);

  const fetchFormData = async () => {
    try {
      setIsLoadingData(true);
      const [categoriesResponse, programsResponse] = await Promise.all([
        categoriesAPI.getCategories(),
        programsAPI.getPrograms({ limit: 100, status: 'active' })
      ]);
      
      setCategories(categoriesResponse.data.data);
      setPrograms(programsResponse.data.data);
    } catch (err) {
      setError('Failed to load form data');
      console.error('Error fetching form data:', err);
    } finally {
      setIsLoadingData(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setError("");
  };

  const handleOptionChange = (index, field, value) => {
    setFormData((prev) => {
      const newOptions = [...prev.options];

      if (field === "isCorrect") {
        // If setting to correct, set all others to false (single correct answer)
        newOptions.forEach((opt, i) => {
          newOptions[i] = {
            ...opt,
            isCorrect: i === index ? value === "true" : false,
          };
        });
      } else {
        // For text changes
        newOptions[index] = {
          ...newOptions[index],
          [field]: value,
        };
      }

      return { ...prev, options: newOptions };
    });
  };

  const addOption = () => {
    setFormData((prev) => ({
      ...prev,
      options: [...prev.options, { text: "", isCorrect: false }],
    }));
  };

  const removeOption = (index) => {
    if (formData.options.length > 2) {
      setFormData((prev) => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Validate required fields
      if (!formData.title.trim()) {
        throw new Error("Question title is required");
      }

      if (!formData.category) {
        throw new Error("Category selection is required");
      }

      // Validate options
      if (formData.options.length < 2) {
        throw new Error("At least 2 options are required");
      }

      // Validate option texts
      const emptyOptions = formData.options.filter((opt) => !opt.text.trim());
      if (emptyOptions.length > 0) {
        throw new Error("All options must have text");
      }

      // Validate at least one correct option
      const hasCorrectOption = formData.options.some((opt) => opt.isCorrect);
      if (!hasCorrectOption) {
        throw new Error("At least one option must be marked as correct");
      }

      // Validate unique options
      const optionTexts = formData.options.map((opt) =>
        opt.text.toLowerCase().trim()
      );
      const uniqueOptions = new Set(optionTexts);
      if (uniqueOptions.size !== formData.options.length) {
        throw new Error("Options must be unique");
      }

      const questionData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        program: formData.program || undefined,
        type: formData.type,
        options: formData.options,
        isRequired: formData.isRequired,
        points: parseInt(formData.points) || 1,
      };

      if (question) {
        // Update existing question
        await questionsAPI.updateQuestion(question._id, questionData);
      } else {
        // Create new question
        await questionsAPI.createQuestion(questionData);
      }

      onSuccess();
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to save question"
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingData) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {question ? "Edit MCQ Question" : "Create New MCQ Question"}
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700"
          disabled={isLoading}
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Question Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              required
              placeholder="Enter your question here"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              placeholder="Enter question description (optional)"
              disabled={isLoading}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                required
                disabled={isLoading}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category.title}>
                    {category.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Program (Optional)
              </label>
              <select
                name="program"
                value={formData.program}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                disabled={isLoading}
              >
                <option value="">Select a program (optional)</option>
                {programs.map((program) => (
                  <option key={program._id} value={program.title}>
                    {program.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Points *
              </label>
              <select
                name="points"
                value={formData.points}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                required
                disabled={isLoading}
              >
                {[1, 2, 3, 4, 5].map((point) => (
                  <option key={point} value={point}>
                    {point} point{point !== 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Options Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Options *
            </label>

            <div className="space-y-3">
              {formData.options.map((option, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 border rounded-lg"
                >
                  <input
                    type="radio"
                    name="correctOption"
                    checked={option.isCorrect}
                    onChange={(e) =>
                      handleOptionChange(
                        index,
                        "isCorrect",
                        e.target.checked.toString()
                      )
                    }
                    className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76]"
                    disabled={isLoading}
                  />

                  <input
                    type="text"
                    value={option.text}
                    onChange={(e) =>
                      handleOptionChange(index, "text", e.target.value)
                    }
                    className="flex-1 p-2 border rounded focus:outline-none focus:ring-1 focus:ring-[#b98f76]"
                    placeholder={`Option ${index + 1}`}
                    disabled={isLoading}
                    required
                  />

                  {formData.options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOption(index)}
                      className="text-red-600 hover:text-red-800 p-1"
                      disabled={isLoading}
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addOption}
              className="mt-3 flex items-center text-[#b98f76] hover:text-[#a57d68]"
              disabled={isLoading || formData.options.length >= 6}
            >
              <PlusIcon className="h-4 w-4 mr-1" />
              Add Option (Max: 6)
            </button>

            <p className="text-xs text-gray-500 mt-2">
              Select the correct answer by clicking the radio button next to it.
              At least 2 options are required, maximum 6 options allowed.
            </p>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="isRequired"
              id="isRequired"
              checked={formData.isRequired}
              onChange={handleChange}
              className="h-4 w-4 text-[#b98f76] focus:ring-[#b98f76] border-gray-300 rounded"
              disabled={isLoading}
            />
            <label
              htmlFor="isRequired"
              className="ml-2 block text-sm text-gray-900"
            >
              Required question
            </label>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-[#b98f76] text-white rounded-lg hover:bg-[#a57d68] disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading
              ? "Saving..."
              : question
              ? "Update Question"
              : "Create Question"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default QuestionForm;