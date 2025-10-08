const Joi = require('joi');

// Validation schema for creating inquiry
const createInquirySchema = Joi.object({
  name: Joi.string().required().trim().min(2).max(50).messages({
    'string.empty': 'Name is required',
    'string.min': 'Name must be at least 2 characters long',
    'string.max': 'Name cannot exceed 50 characters'
  }),
  
  dob: Joi.date().required().max('now').messages({
    'date.base': 'Date of birth must be a valid date',
    'date.max': 'Date of birth cannot be in the future',
    'any.required': 'Date of birth is required'
  }),
  
  phone: Joi.string().required().pattern(/^[0-9]{10}$/).messages({
    'string.empty': 'Phone number is required',
    'string.pattern.base': 'Phone number must be exactly 10 digits'
  }),
  
  email: Joi.string().required().email().lowercase().trim().messages({
    'string.empty': 'Email is required',
    'string.email': 'Please enter a valid email address'
  }),
  
  loanType: Joi.string().required().valid('Personal', 'Business', 'Daily Use', 'Education', 'Home', 'Car').messages({
    'string.empty': 'Loan type is required',
    'any.only': 'Loan type must be one of: Personal, Business, Daily Use, Education, Home, Car'
  }),
  
  monthlySalary: Joi.number().required().positive().min(1000).messages({
    'number.base': 'Monthly salary must be a number',
    'number.positive': 'Monthly salary must be positive',
    'number.min': 'Monthly salary must be at least 1000'
  }),
  
  city: Joi.string().optional().trim().max(50).messages({
    'string.max': 'City name cannot exceed 50 characters'
  }),
  
  message: Joi.string().optional().trim().max(500).messages({
    'string.max': 'Message cannot exceed 500 characters'
  })
});

// Validation schema for updating inquiry status
const updateStatusSchema = Joi.object({
  status: Joi.string().required().valid('New', 'In Progress', 'Contacted', 'Closed').messages({
    'string.empty': 'Status is required',
    'any.only': 'Status must be one of: New, In Progress, Contacted, Closed'
  })
});

// Validation schema for admin signup
const adminSignupSchema = Joi.object({
  name: Joi.string().required().trim().min(2).max(50).messages({
    'string.empty': 'Name is required',
    'string.min': 'Name must be at least 2 characters long',
    'string.max': 'Name cannot exceed 50 characters'
  }),
  
  email: Joi.string().required().email().lowercase().trim().messages({
    'string.empty': 'Email is required',
    'string.email': 'Please enter a valid email address'
  }),
  
  password: Joi.string().required().min(6).messages({
    'string.empty': 'Password is required',
    'string.min': 'Password must be at least 6 characters long'
  })
});

// Validation schema for admin login
const adminLoginSchema = Joi.object({
  email: Joi.string().required().email().lowercase().trim().messages({
    'string.empty': 'Email is required',
    'string.email': 'Please enter a valid email address'
  }),
  
  password: Joi.string().required().messages({
    'string.empty': 'Password is required'
  })
});

// Middleware functions
const validateCreateInquiry = (req, res, next) => {
  const { error } = createInquirySchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => detail.message)
    });
  }
  next();
};

const validateUpdateStatus = (req, res, next) => {
  const { error } = updateStatusSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => detail.message)
    });
  }
  next();
};

const validateAdminSignup = (req, res, next) => {
  const { error } = adminSignupSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => detail.message)
    });
  }
  next();
};

const validateAdminLogin = (req, res, next) => {
  const { error } = adminLoginSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => detail.message)
    });
  }
  next();
};

module.exports = {
  validateCreateInquiry,
  validateUpdateStatus,
  validateAdminSignup,
  validateAdminLogin
};
