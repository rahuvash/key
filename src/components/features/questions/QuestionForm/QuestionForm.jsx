// src/components/features/questions/QuestionForm/QuestionForm.jsx
import { useState, useEffect } from "react";
import { XMarkIcon, PlusIcon, TrashIcon, PhotoIcon, VideoCameraIcon } from "@heroicons/react/24/outline";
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
      { text: "", isCorrect: false },
      { text: "", isCorrect: false },
    ],
    imageFile: null,
    videoFile: null,
    videoDuration: "",
    isRequired: false,
    points: 1,
  });
  const [categories, setCategories] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [videoPreview, setVideoPreview] = useState("");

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
        options: question.options && question.options.length > 0
          ? question.options.map((opt) =>
              typeof opt === "string" ? { text: opt, isCorrect: false } : opt
            )
          : [
              { text: "", isCorrect: false },
              { text: "", isCorrect: false },
              { text: "", isCorrect: false },
              { text: "", isCorrect: false },
            ],
        imageFile: null,
        videoFile: null,
        videoDuration: question.videoDuration || "",
        isRequired: question.isRequired || false,
        points: question.points || 1,
      });
      
      if (question.imageUrl) setImagePreview(question.imageUrl);
      if (question.videoUrl) setVideoPreview(question.videoUrl);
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
        // For all question types, only one correct answer
        newOptions.forEach((opt, i) => {
          newOptions[i] = {
            ...opt,
            isCorrect: i === index ? value === "true" : false,
          };
        });
      } else {
        newOptions[index] = {
          ...newOptions[index],
          [field]: value,
        };
      }

      return { ...prev, options: newOptions };
    });
  };

  const addOption = () => {
    if (formData.options.length < 6) {
      setFormData((prev) => ({
        ...prev,
        options: [...prev.options, { text: "", isCorrect: false }],
      }));
    }
  };

  const removeOption = (index) => {
    if (formData.options.length > 2) {
      setFormData((prev) => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index),
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError("Image size must be less than 10MB");
        return;
      }
      setFormData(prev => ({ ...prev, imageFile: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        setError("Video size must be less than 50MB");
        return;
      }
      setFormData(prev => ({ ...prev, videoFile: file }));
      setVideoPreview(URL.createObjectURL(file));
      
      // Create video element to get duration
      const video = document.createElement('video');
      video.src = URL.createObjectURL(file);
      video.onloadedmetadata = () => {
        setFormData(prev => ({ 
          ...prev, 
          videoDuration: Math.round(video.duration) 
        }));
      };
    }
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, imageFile: null }));
    setImagePreview("");
  };

  const removeVideo = () => {
    setFormData(prev => ({ ...prev, videoFile: null, videoDuration: "" }));
    setVideoPreview("");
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

      // Validate options for ALL question types
      if (formData.options.length < 2) {
        throw new Error("At least 2 options are required");
      }

      const emptyOptions = formData.options.filter((opt) => !opt.text.trim());
      if (emptyOptions.length > 0) {
        throw new Error("All options must have text");
      }

      const hasCorrectOption = formData.options.some((opt) => opt.isCorrect);
      if (!hasCorrectOption) {
        throw new Error("At least one option must be marked as correct");
      }

      const optionTexts = formData.options.map((opt) =>
        opt.text.toLowerCase().trim()
      );
      const uniqueOptions = new Set(optionTexts);
      if (uniqueOptions.size !== formData.options.length) {
        throw new Error("Options must be unique");
      }

      // Type-specific validations
      if (formData.type === "image-test") {
        if (!formData.imageFile && !imagePreview) {
          throw new Error("Image is required for image test questions");
        }
      } else if (formData.type === "video-test") {
        if (!formData.videoFile && !videoPreview) {
          throw new Error("Video is required for video test questions");
        }
        if (!formData.videoDuration || formData.videoDuration <= 0) {
          throw new Error("Valid video duration is required");
        }
      }

      const questionData = new FormData();
      questionData.append('title', formData.title.trim());
      questionData.append('description', formData.description.trim());
      questionData.append('category', formData.category);
      questionData.append('program', formData.program || '');
      questionData.append('type', formData.type);
      questionData.append('isRequired', formData.isRequired.toString());
      questionData.append('points', formData.points.toString());
      
      // Append options for ALL question types
      questionData.append('options', JSON.stringify(formData.options));
      
      if (formData.type === 'video-test') {
        questionData.append('videoDuration', formData.videoDuration.toString());
      }
      
      if (formData.imageFile) {
        questionData.append('image', formData.imageFile);
      }
      
      if (formData.videoFile) {
        questionData.append('video', formData.videoFile);
      }

      if (question) {
        await questionsAPI.updateQuestion(question._id, questionData);
      } else {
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
          {question ? `Edit ${formData.type.toUpperCase()} Question` : `Create New ${formData.type.toUpperCase()} Question`}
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

      <form onSubmit={handleSubmit} className="space-y-6" encType="multipart/form-data">
        <div className="grid grid-cols-1 gap-6">
          {/* Question Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Question Type *
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
              required
              disabled={isLoading}
            >
              <option value="mcq">Multiple Choice (MCQ)</option>
              <option value="image-test">Image Test with MCQ</option>
              <option value="video-test">Video Test with MCQ</option>
            </select>
          </div>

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

            {formData.type === 'video-test' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Video Duration (seconds) *
                </label>
                <input
                  type="number"
                  name="videoDuration"
                  value={formData.videoDuration}
                  onChange={handleChange}
                  min="1"
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b98f76]"
                  required
                  disabled={isLoading}
                />
              </div>
            )}
          </div>

          {/* Image Upload Section */}
          {(formData.type === 'image-test') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                {formData.type === 'image-test' ? 'Image Upload *' : 'Image Upload (Optional)'}
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {imagePreview ? (
                  <div className="relative inline-block">
                    <img 
                      src={imagePreview} 
                      alt="Question preview" 
                      className="max-h-64 mx-auto rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                    >
                      <XMarkIcon className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div>
                    <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4 flex text-sm text-gray-600">
                      <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#b98f76] hover:text-[#a57d68]">
                        <span>Upload an image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="sr-only"
                          disabled={isLoading}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Video Upload Section */}
          {formData.type === 'video-test' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Video Upload *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {videoPreview ? (
                  <div className="relative inline-block">
                    <video 
                      src={videoPreview} 
                      controls
                      className="max-h-64 mx-auto rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={removeVideo}
                      className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                    >
                      <XMarkIcon className="h-4 w-4" />
                    </button>
                    {formData.videoDuration && (
                      <p className="text-sm text-gray-600 mt-2">
                        Duration: {formData.videoDuration} seconds
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <VideoCameraIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4 flex text-sm text-gray-600">
                      <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#b98f76] hover:text-[#a57d68]">
                        <span>Upload a video</span>
                        <input
                          type="file"
                          accept="video/*"
                          onChange={handleVideoChange}
                          className="sr-only"
                          disabled={isLoading}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">MP4, MOV up to 50MB</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Options Section - For ALL question types */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Answer Options *
            </label>
            <p className="text-sm text-gray-600 mb-4">
              {formData.type === 'mcq' 
                ? 'Create multiple choice options for this question' 
                : formData.type === 'image-test'
                ? 'Create multiple choice options based on the image'
                : 'Create multiple choice options based on the video'
              }
            </p>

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

            {formData.options.length < 6 && (
              <button
                type="button"
                onClick={addOption}
                className="mt-3 flex items-center text-[#b98f76] hover:text-[#a57d68]"
                disabled={isLoading}
              >
                <PlusIcon className="h-4 w-4 mr-1" />
                Add Option (Max: 6)
              </button>
            )}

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