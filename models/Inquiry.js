const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  dob: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[0-9]{10}$/, 'Phone number must be exactly 10 digits']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  loanType: {
    type: String,
    required: [true, 'Loan type is required'],
    enum: {
      values: ['Personal', 'Business', 'Daily Use', 'Education', 'Home', 'Car'],
      message: 'Loan type must be one of: Personal, Business, Daily Use, Education, Home, Car'
    }
  },
  monthlySalary: {
    type: Number,
    required: [true, 'Monthly salary is required'],
    min: [1000, 'Monthly salary must be at least 1000']
  },
  city: {
    type: String,
    trim: true
  },
  message: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: {
      values: ['New', 'In Progress', 'Contacted', 'Closed'],
      message: 'Status must be one of: New, In Progress, Contacted, Closed'
    },
    default: 'New'
  }
}, {
  timestamps: true
});

// Index for better query performance
inquirySchema.index({ email: 1, phone: 1 });
inquirySchema.index({ status: 1 });
inquirySchema.index({ createdAt: -1 });

module.exports = mongoose.model('Inquiry', inquirySchema);
