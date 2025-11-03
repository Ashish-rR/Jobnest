const Assessment = require('../models/Assessment');
const JobSeeker = require('../models/JobSeeker');

// Submit personality assessment
exports.submitAssessment = async (req, res) => {
  try {
    const { answers } = req.body;
    const jobSeekerId = req.user.userId;

    // Check if assessment already completed
    const existingAssessment = await Assessment.findOne({ jobSeekerId });
    if (existingAssessment) {
      return res.status(400).json({ message: 'Assessment already completed' });
    }

    // Calculate result based on answers
    const result = calculatePersonalityResult(answers);

    // Save assessment
    const newAssessment = new Assessment({
      jobSeekerId,
      answers,
      result
    });

    await newAssessment.save();

    // Update job seeker profile
    await JobSeeker.findByIdAndUpdate(jobSeekerId, {
      assessmentCompleted: true,
      personalityResult: result
    });

    res.status(201).json({ 
      message: 'Assessment completed successfully',
      result
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error submitting assessment' });
  }
};

// Get assessment result
exports.getAssessmentResult = async (req, res) => {
  try {
    const jobSeekerId = req.user.userId;

    const assessment = await Assessment.findOne({ jobSeekerId });
    
    if (!assessment) {
      return res.status(404).json({ message: 'No assessment found' });
    }

    res.json(assessment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching assessment' });
  }
};

// Simple personality calculation logic
function calculatePersonalityResult(answers) {
  let teamwork = 0;
  let creativity = 0;
  let independence = 0;
  let analytical = 0;

  // Question mapping (simplified logic)
  const answerValues = {
    'Strongly Agree': 2,
    'Agree': 1,
    'Neutral': 0,
    'Disagree': -1,
    'Strongly Disagree': -2
  };

  // Q1: Teamwork
  teamwork += answerValues[answers.q1] || 0;
  
  // Q2: Creativity
  creativity += answerValues[answers.q2] || 0;
  
  // Q3: Independence
  independence += answerValues[answers.q3] || 0;
  
  // Q4: Analytical
  analytical += answerValues[answers.q4] || 0;
  
  // Q5: Teamwork
  teamwork += answerValues[answers.q5] || 0;
  
  // Q6: Creativity
  creativity += answerValues[answers.q6] || 0;
  
  // Q7: Independence
  independence += answerValues[answers.q7] || 0;
  
  // Q8: Analytical
  analytical += answerValues[answers.q8] || 0;

  // Determine personality type
  const traits = [];
  
  if (teamwork > 1) traits.push('Collaborative');
  if (creativity > 1) traits.push('Creative');
  if (independence > 1) traits.push('Independent');
  if (analytical > 1) traits.push('Analytical');

  if (traits.length === 0) {
    traits.push('Balanced');
  }

  return traits.join(' & ');
}