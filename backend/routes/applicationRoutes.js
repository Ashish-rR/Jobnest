const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const authMiddleware = require('../middleware/auth');

// Apply for job
router.post('/', authMiddleware, applicationController.applyForJob);

// Get my applications (job seeker)
router.get('/my-applications', authMiddleware, applicationController.getMyApplications);

// Get applications for a job (employer)
router.get('/job/:jobId?', authMiddleware, applicationController.getJobApplications);

// Update application status
router.put('/:applicationId', authMiddleware, applicationController.updateApplicationStatus);

module.exports = router;