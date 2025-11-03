const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JobSeeker = require('../models/JobSeeker');
const Employer = require('../models/Employer');

// Register Job Seeker
exports.registerJobSeeker = async (req, res) => {
  try {
    const { firstName, lastName, email, phoneNumber, password, file } = req.body;

    // Check if user already exists
    const existingUser = await JobSeeker.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Handle file upload
    let resumeData = null;
    if (req.file) {
      resumeData = {
        fileName: req.file.originalname,
        fileType: req.file.mimetype,
        size: req.file.size,
        filePath: req.file.path
      };
    }

    // Create new job seeker
    const newJobSeeker = new JobSeeker({
      firstName,
      lastName,
      email,
      phoneNumber,
      password: hashedPassword,
      resumeFile: resumeData
    });

    await newJobSeeker.save();

    res.status(201).json({ 
      message: 'Job Seeker registered successfully',
      userId: newJobSeeker._id,
      userType: 'jobseeker'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// Register Employer
exports.registerEmployer = async (req, res) => {
  try {
    const { firstName, lastName, companyName, email, phoneNumber, password, companyDescription } = req.body;

    // Check if employer already exists
    const existingEmployer = await Employer.findOne({ email });
    if (existingEmployer) {
      return res.status(400).json({ message: 'Employer already exists with this email' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Handle file upload (logo)
    let logoData = null;
    if (req.file) {
      logoData = {
        fileName: req.file.originalname,
        fileType: req.file.mimetype,
        size: req.file.size,
        filePath: req.file.path
      };
    }

    // Create new employer
    const newEmployer = new Employer({
      firstName,
      lastName,
      companyName,
      email,
      phoneNumber,
      password: hashedPassword,
      companyLogo: logoData,
      companyDescription
    });

    await newEmployer.save();

    res.status(201).json({ 
      message: 'Employer registered successfully',
      userId: newEmployer._id,
      userType: 'employer'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password, userType } = req.body;

    let user;
    if (userType === 'jobseeker') {
      user = await JobSeeker.findOne({ email });
    } else if (userType === 'employer') {
      user = await Employer.findOne({ email });
    }

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Create JWT token
    const token = jwt.sign(
      { userId: user._id, userType: userType },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        userType: userType,
        assessmentCompleted: user.assessmentCompleted || false
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during login' });
  }
};