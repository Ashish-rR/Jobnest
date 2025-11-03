const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  employerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employer',
    required: true
  },
  jobTitle: {
    type: String,
    required: true,
    trim: true
  },
  jobDescription: {
    type: String,
    required: true
  },
  requiredSkills: {
    type: [String],
    required: true
  },
  salaryRange: {
    type: String,
    required: true
  },
  location: {
    type: String,
    default: ''
  },
  jobType: {
    type: String,
    default: 'Full-time'
  },
  experience: {
    type: String,
    default: ''
  },
  postedDate: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Job', jobSchema);