// Utility functions for form validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  // Accepts 10 digits, with optional country code
  const phoneRegex = /^(\+?\d{1,3})?[-.\s]?\(?(\d{3})\)?[-.\s]?(\d{3})[-.\s]?(\d{4})$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

export const validateRequired = (value) => {
  return value !== undefined && value !== null && value.toString().trim() !== '';
};

export const validateMinLength = (value, minLength) => {
  return value !== undefined && value !== null && value.toString().trim().length >= minLength;
};

// Generic validation function that accepts validation rules
export const validateField = (value, rules) => {
  const errors = [];

  if (rules.required && !validateRequired(value)) {
    errors.push(rules.requiredMessage || 'This field is required');
  }

  if (rules.minLength && !validateMinLength(value, rules.minLength)) {
    errors.push(rules.minLengthMessage || `Minimum length is ${rules.minLength} characters`);
  }

  if (rules.email && !validateEmail(value)) {
    errors.push(rules.emailMessage || 'Please enter a valid email address');
  }

  if (rules.phone && !validatePhone(value)) {
    errors.push(rules.phoneMessage || 'Please enter a valid phone number');
  }

  if (rules.password && !validatePassword(value)) {
    errors.push(rules.passwordMessage || 'Password must contain at least 8 characters, including uppercase, lowercase, number and special character');
  }

  // Custom validation function
  if (rules.custom && typeof rules.custom === 'function') {
    const customResult = rules.custom(value);
    if (customResult !== true) {
      errors.push(customResult || 'Invalid value');
    }
  }

  return errors;
};

// Validate an entire form based on a schema
export const validateForm = (formData, schema) => {
  const errors = {};

  for (const field in schema) {
    if (schema.hasOwnProperty(field)) {
      const fieldErrors = validateField(formData[field], schema[field]);
      if (fieldErrors.length > 0) {
        errors[field] = fieldErrors;
      }
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export default {
  validateEmail,
  validatePhone,
  validatePassword,
  validateRequired,
  validateMinLength,
  validateField,
  validateForm
};