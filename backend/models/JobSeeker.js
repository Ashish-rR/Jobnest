const mongoose = require('mongoose');

const jobSeekerSchema = new mongoose.Schema({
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
  resumeFile: {
    fileName: String,
    fileType: String,
    size: Number,
    filePath: String
  },
  skills: {
    type: [String],
    default: []
  },
  experience: {
    type: String,
    default: ''
  },
  preferences: {
    type: String,
    default: ''
  },
  socialLinks: {
    linkedin: String,
    github: String,
    portfolio: String
  },
  personalityResult: {
    type: String,
    default: null
  },
  assessmentCompleted: {
    type: Boolean,
    default: false
  },
  userType: {
    type: String,
    default: 'jobseeker'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('JobSeeker', jobSeekerSchema);