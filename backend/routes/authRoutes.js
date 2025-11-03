const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { uploadResume, uploadLogo } = require('../middleware/upload');

// Register routes
router.post('/register/jobseeker', uploadResume.single('file'), authController.registerJobSeeker);
router.post('/register/employer', uploadLogo.single('file'), authController.registerEmployer);

// Login route
router.post('/login', authController.login);

module.exports = router;