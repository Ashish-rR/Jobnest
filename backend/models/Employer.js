const mongoose = require('mongoose');

const employerSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  companyName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  companyLogo: {
    fileName: String,
    fileType: String,
    size: Number,
    filePath: String
  },
  companyDescription: {
    type: String,
    default: ''
  },
  companyCulture: {
    type: String,
    default: ''
  },
  companyValues: {
    type: String,
    default: ''
  },
  userType: {
    type: String,
    default: 'employer'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Employer', employerSchema);