const express = require('express');
const router = express.Router();
const assessmentController = require('../controllers/assessmentController');
const authMiddleware = require('../middleware/auth');

// Submit assessment
router.post('/', authMiddleware, assessmentController.submitAssessment);

// Get assessment result
router.get('/', authMiddleware, assessmentController.getAssessmentResult);

module.exports = router;