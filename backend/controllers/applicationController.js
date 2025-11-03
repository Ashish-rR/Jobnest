const Application = require('../models/Application');
const Job = require('../models/Job');
const JobSeeker = require('../models/JobSeeker');

// Apply for a job
exports.applyForJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    const jobSeekerId = req.user.userId;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({ jobId, jobSeekerId });
    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Create application
    const newApplication = new Application({
      jobId,
      jobSeekerId,
      employerId: job.employerId,
      coverLetter
    });

    await newApplication.save();

    res.status(201).json({ 
      message: 'Application submitted successfully',
      application: newApplication
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error submitting application' });
  }
};

// Get job seeker's applications
exports.getMyApplications = async (req, res) => {
  try {
    const jobSeekerId = req.user.userId;

    const applications = await Application.find({ jobSeekerId })
      .populate('jobId', 'jobTitle jobDescription salaryRange location')
      .populate('employerId', 'companyName')
      .sort({ appliedDate: -1 });

    res.json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching applications' });
  }
};

// Get applications for employer's jobs
exports.getJobApplications = async (req, res) => {
  try {
    const employerId = req.user.userId;
    const { jobId } = req.params;

    let query = { employerId };
    if (jobId) {
      query.jobId = jobId;
    }

    const applications = await Application.find(query)
      .populate('jobSeekerId', 'firstName lastName email phoneNumber resumeFile skills experience personalityResult')
      .populate('jobId', 'jobTitle')
      .sort({ appliedDate: -1 });

    res.json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching applications' });
  }
};

// Update application status
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;
    const employerId = req.user.userId;

    const application = await Application.findOne({ _id: applicationId, employerId });
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found or unauthorized' });
    }

    application.status = status;
    await application.save();

    res.json({ message: 'Application status updated', application });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating application status' });
  }
};