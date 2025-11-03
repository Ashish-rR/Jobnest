const Job = require('../models/Job');
const Employer = require('../models/Employer');

// Create job
exports.createJob = async (req, res) => {
  try {
    const { jobTitle, jobDescription, requiredSkills, salaryRange, location, jobType, experience } = req.body;
    const employerId = req.user.userId;

    const newJob = new Job({
      employerId,
      jobTitle,
      jobDescription,
      requiredSkills: Array.isArray(requiredSkills) ? requiredSkills : requiredSkills.split(',').map(s => s.trim()),
      salaryRange,
      location,
      jobType,
      experience
    });

    await newJob.save();

    res.status(201).json({ 
      message: 'Job posted successfully',
      job: newJob
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating job' });
  }
};

// Get all jobs (with optional filtering for job seekers)
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true })
      .populate('employerId', 'companyName companyDescription')
      .sort({ postedDate: -1 });

    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching jobs' });
  }
};

// Get jobs posted by specific employer
exports.getEmployerJobs = async (req, res) => {
  try {
    const employerId = req.user.userId;
    const jobs = await Job.find({ employerId }).sort({ postedDate: -1 });

    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching employer jobs' });
  }
};

// Get single job details
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('employerId', 'companyName companyDescription email phoneNumber');
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching job details' });
  }
};

// Update job
exports.updateJob = async (req, res) => {
  try {
    const jobId = req.params.id;
    const employerId = req.user.userId;

    const job = await Job.findOne({ _id: jobId, employerId });
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found or unauthorized' });
    }

    Object.assign(job, req.body);
    await job.save();

    res.json({ message: 'Job updated successfully', job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating job' });
  }
};

// Delete job
exports.deleteJob = async (req, res) => {
  try {
    const jobId = req.params.id;
    const employerId = req.user.userId;

    const job = await Job.findOneAndDelete({ _id: jobId, employerId });
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found or unauthorized' });
    }

    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting job' });
  }
};