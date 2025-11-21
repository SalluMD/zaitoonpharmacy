// Utility functions for consistent error handling
export const handleApiError = (error) => {
  console.error('API Error:', error);
  
  if (error.response) {
    // Server responded with error status
    switch (error.response.status) {
      case 400:
        return 'Bad Request - Please check your input';
      case 401:
        return 'Unauthorized - Please log in again';
      case 403:
        return 'Forbidden - You do not have permission';
      case 404:
        return 'Not Found - The requested resource was not found';
      case 422:
        return 'Validation Error - Please check your input';
      case 500:
        return 'Internal Server Error - Please try again later';
      case 502:
      case 503:
        return 'Service Unavailable - Please try again later';
      default:
        return `Server Error (${error.response.status}) - Please try again later`;
    }
  } else if (error.request) {
    // Request was made but no response received
    return 'Network Error - Please check your connection';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
};

export const handleFormSubmission = async (submitFunction, setSubmitting, setErrors, setSuccess) => {
  setSubmitting(true);
  setErrors({});
  setSuccess('');
  
  try {
    const result = await submitFunction();
    setSuccess(result?.message || 'Operation completed successfully');
    return { success: true, data: result };
  } catch (error) {
    const errorMessage = handleApiError(error);
    setErrors({ form: errorMessage });
    return { success: false, error: errorMessage };
  } finally {
    setSubmitting(false);
  }
};

export const createErrorSchema = (fieldErrors) => {
  const errors = {};
  
  // Convert array of errors to object format
  if (Array.isArray(fieldErrors)) {
    fieldErrors.forEach(error => {
      if (error.field && error.message) {
        if (!errors[error.field]) {
          errors[error.field] = [];
        }
        errors[error.field].push(error.message);
      }
    });
  }
  
  return errors;
};

export default {
  handleApiError,
  handleFormSubmission,
  createErrorSchema
};