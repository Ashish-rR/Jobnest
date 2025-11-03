const JobSeeker = require('../models/JobSeeker');
const Employer = require('../models/Employer');

// Get job seeker profile
exports.getJobSeekerProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const jobSeeker = await JobSeeker.findById(userId).select('-password');
    
    if (!jobSeeker) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json(jobSeeker);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching profile' });
  }
};

// Update job seeker profile
exports.updateJobSeekerProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { skills, experience, preferences, socialLinks } = req.body;

    const jobSeeker = await JobSeeker.findById(userId);
    
    if (!jobSeeker) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    if (skills) jobSeeker.skills = skills;
    if (experience) jobSeeker.experience = experience;
    if (preferences) jobSeeker.preferences = preferences;
    if (socialLinks) jobSeeker.socialLinks = socialLinks;

    await jobSeeker.save();

    res.json({ message: 'Profile updated successfully', jobSeeker });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating profile' });
  }
};

// Get employer profile
exports.getEmployerProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const employer = await Employer.findById(userId).select('-password');
    
    if (!employer) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json(employer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching profile' });
  }
};

// Update employer profile
exports.updateEmployerProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { companyDescription, companyCulture, companyValues } = req.body;

    const employer = await Employer.findById(userId);
    
    if (!employer) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    if (companyDescription) employer.companyDescription = companyDescription;
    if (companyCulture) employer.companyCulture = companyCulture;
    if (companyValues) employer.companyValues = companyValues;

    await employer.save();

    res.json({ message: 'Profile updated successfully', employer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating profile' });
  }
};