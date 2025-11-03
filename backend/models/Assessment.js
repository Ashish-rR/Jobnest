const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
  jobSeekerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'JobSeeker',
    required: true
  },
  answers: {
    type: Map,
    of: String
  },
  result: {
    type: String,
    required: true
  },
  completedDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Assessment', assessmentSchema);