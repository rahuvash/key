// src/components/features/forms/FormDetails/FormDetails.jsx
import { useState, useEffect } from "react";
import { formsAPI } from "../../../../services/api/forms";
import {
  ArrowLeftIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  DocumentTextIcon,
  ChartBarIcon,
  ShareIcon,
  LinkIcon,
  CalendarIcon,
  UserIcon,
  ClockIcon,
  XMarkIcon
} from "@heroicons/react/24/outline";
import FormPreview from "../FormPreview/FormPreview";

const FormDetails = ({ formId, onBack, onEditForm }) => {
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState([]);
  const [selectedResponse, setSelectedResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingResponses, setIsLoadingResponses] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("fields");
  const [shareLink, setShareLink] = useState("");
  const [responseStats, setResponseStats] = useState({
    total: 0,
    last7Days: 0,
    byStatus: {}
  });

  useEffect(() => {
    if (formId) {
      fetchForm();
    }
  }, [formId]);

  useEffect(() => {
    if (activeTab === "responses" && formId) {
      fetchFormResponses();
      fetchResponseStats();
    }
  }, [activeTab, formId]);

  const fetchForm = async () => {
    try {
      setIsLoading(true);
      const response = await formsAPI.getForm(formId);
      setForm(response.data.data);
    } catch (err) {
      setError("Failed to fetch form details");
      console.error("Error fetching form:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFormResponses = async () => {
    try {
      setIsLoadingResponses(true);
      const response = await formsAPI.getFormResponses(formId);
      setResponses(response.data.data);
    } catch (err) {
      setError("Failed to fetch form responses");
      console.error("Error fetching responses:", err);
    } finally {
      setIsLoadingResponses(false);
    }
  };

  const fetchResponseStats = async () => {
    try {
      const response = await formsAPI.getResponseStats(formId);
      setResponseStats(response.data.data);
    } catch (err) {
      console.error("Error fetching response stats:", err);
    }
  };

  const handleToggleStatus = async () => {
    if (!form) return;

    try {
      const response = await formsAPI.toggleFormStatus(form._id);
      setForm(response.data.data);
    } catch (err) {
      setError("Failed to update form status");
      console.error("Error toggling form status:", err);
    }
  };

  const handleGenerateShareLink = async () => {
    try {
      const response = await formsAPI.generateShareLink(formId);
      setShareLink(response.data.data.shareLink);
    } catch (err) {
      setError("Failed to generate share link");
      console.error("Error generating share link:", err);
    }
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      alert('Share link copied to clipboard!');
    } catch (err) {
      setError("Failed to copy to clipboard");
    }
  };

  const handleDeleteResponse = async (responseId) => {
    if (window.confirm('Are you sure you want to delete this response?')) {
      try {
        await formsAPI.deleteFormResponse(responseId);
        fetchFormResponses();
        fetchResponseStats();
        if (selectedResponse && selectedResponse._id === responseId) {
          setSelectedResponse(null);
        }
      } catch (err) {
        setError("Failed to delete response");
        console.error("Error deleting response:", err);
      }
    }
  };

  const handleViewResponse = (response) => {
    setSelectedResponse(response);
  };

  const handleCloseResponseView = () => {
    setSelectedResponse(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadgeColor = (status) => {
    const colors = {
      active: "bg-green-100 text-green-800",
      inactive: "bg-red-100 text-red-800",
      draft: "bg-yellow-100 text-yellow-800",
      submitted: "bg-blue-100 text-blue-800",
      in_review: "bg-yellow-100 text-yellow-800",
      approved: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800"
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const renderResponseValue = (field, value) => {
    if (!value && value !== 0) return "-";
    
    if (Array.isArray(value)) {
      return value.join(", ");
    }
    
    if (field.type === 'date' && value) {
      return formatDate(value);
    }
    
    return value.toString();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b98f76]"></div>
      </div>
    );
  }

  if (error || !form) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Form Not Found
        </h1>
        <p className="text-gray-600 mb-4">
          {error || "The requested form could not be found."}
        </p>
        <button
          onClick={onBack}
          className="text-[#b98f76] hover:text-[#a57d68]"
        >
          ← Back to Forms
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Response Detail Modal */}
      {selectedResponse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-800">Response Details</h2>
              <button
                onClick={handleCloseResponseView}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              {/* Response Metadata */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Submitted On</h3>
                  <p className="text-gray-900">{formatDate(selectedResponse.createdAt)}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Status</h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(selectedResponse.status)}`}>
                    {selectedResponse.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                {selectedResponse.submittedBy && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Submitted By</h3>
                    <p className="text-gray-900">{selectedResponse.submittedBy.name}</p>
                    <p className="text-sm text-gray-600">{selectedResponse.submittedBy.email}</p>
                  </div>
                )}
                {selectedResponse.client && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Client</h3>
                    <p className="text-gray-900">{selectedResponse.client.name}</p>
                    <p className="text-sm text-gray-600">{selectedResponse.client.email}</p>
                  </div>
                )}
              </div>

              {/* Response Data */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Form Responses</h3>
                {form.fields?.map((field, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800 mb-2">
                          {field.label}
                          {field.required && <span className="text-red-500 ml-1">*</span>}
                        </h4>
                        <p className="text-sm text-gray-600 mb-2">Type: {field.type}</p>
                        <div className="bg-gray-50 p-3 rounded">
                          <p className="text-gray-900">
                            {renderResponseValue(field, selectedResponse.responses[field.name])}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-3 p-6 border-t">
              <button
                onClick={handleCloseResponseView}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              <button
                onClick={() => handleDeleteResponse(selectedResponse._id)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete Response
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <div>
          <button
            onClick={onBack}
            className="text-[#b98f76] hover:text-[#a57d68] mb-2 flex items-center text-sm"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            Back to Forms
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Form Details</h1>
        </div>
        <div className="flex space-x-2">
          {form.isPublic && form.status === 'active' && (
            <button
              onClick={handleGenerateShareLink}
              className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <ShareIcon className="h-4 w-4 mr-1" />
              Share Form
            </button>
          )}
          <button
            onClick={() => onEditForm(form)}
            className="flex items-center px-3 py-2 bg-[#b98f76] text-white rounded-lg hover:bg-[#a57d68]"
          >
            <PencilIcon className="h-4 w-4 mr-1" />
            Edit Form
          </button>
          <button
            onClick={handleToggleStatus}
            className={`flex items-center px-3 py-2 rounded-lg ${
              form.status === "active"
                ? "bg-red-100 text-red-800 hover:bg-red-200"
                : "bg-green-100 text-green-800 hover:bg-green-200"
            }`}
          >
            {form.status === "active" ? "Deactivate" : "Activate"}
          </button>
        </div>
      </div>

      {shareLink && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <LinkIcon className="h-5 w-5 text-blue-600 mr-2" />
              <span className="text-blue-800">Shareable Link:</span>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={shareLink}
                readOnly
                className="flex-1 px-3 py-1 border rounded text-sm bg-white"
              />
              <button
                onClick={handleCopyShareLink}
                className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
              >
                Copy
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
        <div className="bg-gradient-to-r from-[#b98f76] to-[#a57d68] p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">{form.title}</h2>
              <p className="text-blue-100 opacity-90 mt-1">
                {form.description}
              </p>
              <div className="flex items-center gap-2 mt-3">
                <span className="bg-yellow-100 px-2 py-1 rounded text-sm text-yellow-800">
                  {form.category}
                </span>
                <span
                  className={`px-2 py-1 rounded text-sm ${getStatusBadgeColor(
                    form.status
                  )}`}
                >
                  {form.status.charAt(0).toUpperCase() + form.status.slice(1)}
                </span>
                <span className="bg-yellow-100 px-2 py-1 rounded text-sm text-yellow-800">
                  {form.isPublic ? "Public" : "Private"}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">
                {form.fields?.length || 0}
              </div>
              <div className="text-sm opacity-80">Fields</div>
            </div>
          </div>
        </div>

        <div className="border-b">
          <nav className="flex">
            <button
              onClick={() => setActiveTab("fields")}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === "fields"
                  ? "border-b-2 border-[#b98f76] text-[#b98f76]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Fields ({form.fields?.length || 0})
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === "preview"
                  ? "border-b-2 border-[#b98f76] text-[#b98f76]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Preview
            </button>
            <button
              onClick={() => setActiveTab("responses")}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === "responses"
                  ? "border-b-2 border-[#b98f76] text-[#b98f76]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Responses ({form.submissions || 0})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "fields" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">
                  Form Fields
                </h3>
                <button
                  onClick={() => onEditForm(form)}
                  className="flex items-center px-3 py-2 bg-[#b98f76] text-white rounded-lg hover:bg-[#a57d68]"
                >
                  <PlusIcon className="h-4 w-4 mr-1" />
                  Add Field
                </button>
              </div>

              {form.fields?.length === 0 ? (
                <div className="text-center py-8">
                  <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">No fields added yet.</p>
                  <button
                    onClick={() => onEditForm(form)}
                    className="bg-[#b98f76] text-white px-4 py-2 rounded-lg hover:bg-[#a57d68]"
                  >
                    Add First Field
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {form.fields?.map((field, index) => (
                    <div
                      key={index}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3 flex-1">
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                            <span className="text-sm">
                              {(index + 1).toString().padStart(2, "0")}
                            </span>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-800">
                              {field.label}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {field.type}
                            </p>
                            {field.required && (
                              <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded mt-1">
                                Required
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => onEditForm(form)}
                            className="text-[#b98f76] hover:text-[#a57d68] p-1"
                            title="Edit Field"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "preview" && <FormPreview form={form} />}

          {activeTab === "responses" && (
            <div className="space-y-6">
              {/* Response Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <ChartBarIcon className="h-8 w-8 text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm text-blue-600">Total Responses</p>
                      <p className="text-2xl font-bold text-blue-800">{responseStats.totalResponses}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <CalendarIcon className="h-8 w-8 text-green-600 mr-3" />
                    <div>
                      <p className="text-sm text-green-600">Last 7 Days</p>
                      <p className="text-2xl font-bold text-green-800">{responseStats.totalResponses}</p>
                    </div>
                  </div>
                </div>
                {/* <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <UserIcon className="h-8 w-8 text-purple-600 mr-3" />
                    <div>
                      <p className="text-sm text-purple-600">Completion Rate</p>
                      <p className="text-2xl font-bold text-purple-800">
                        {form.submissions > 0 ? Math.round((responseStats.totalResponses / form.submissions) * 100) : 0}%
                      </p>
                    </div>
                  </div>
                </div> */}
              </div>

              {/* Responses Table */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Responses</h3>
                
                {isLoadingResponses ? (
                  <div className="flex justify-center items-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#b98f76]"></div>
                  </div>
                ) : responses.length === 0 ? (
                  <div className="text-center py-8 bg-gray-50 rounded-lg">
                    <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No responses yet.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Submitted By
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {responses.map((response) => (
                          <tr key={response._id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <CalendarIcon className="h-4 w-4 text-gray-400 mr-2" />
                                <span className="text-sm text-gray-900">
                                  {formatDate(response.createdAt)}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <UserIcon className="h-4 w-4 text-gray-400 mr-2" />
                                <span className="text-sm text-gray-900">
                                  {response.submittedBy?.name || 'Anonymous'}
                                  {response.submittedBy?.email && (
                                    <span className="text-xs text-gray-500 block">{response.submittedBy.email}</span>
                                  )}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(response.status)}`}>
                                {response.status.replace('_', ' ').toUpperCase()}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <button
                                onClick={() => handleViewResponse(response)}
                                className="text-blue-600 hover:text-blue-900 mr-3"
                              >
                                View Details
                              </button>
                              <button
                                onClick={() => handleDeleteResponse(response._id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormDetails;