const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');

// Job Seeker routes
router.get('/jobseeker/profile', authMiddleware, userController.getJobSeekerProfile);
router.put('/jobseeker/profile', authMiddleware, userController.updateJobSeekerProfile);

// Employer routes
router.get('/employer/profile', authMiddleware, userController.getEmployerProfile);
router.put('/employer/profile', authMiddleware, userController.updateEmployerProfile);

module.exports = router;