const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const authMiddleware = require('../middleware/auth');

// Create job (employer only)
router.post('/', authMiddleware, jobController.createJob);

// Get all jobs
router.get('/', authMiddleware, jobController.getAllJobs);

// Get employer's jobs
router.get('/my-jobs', authMiddleware, jobController.getEmployerJobs);

// Get single job
router.get('/:id', authMiddleware, jobController.getJobById);

// Update job
router.put('/:id', authMiddleware, jobController.updateJob);

// Delete job
router.delete('/:id', authMiddleware, jobController.deleteJob);

module.exports = router;