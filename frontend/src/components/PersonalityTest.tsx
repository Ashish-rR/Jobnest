import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

interface Answers {
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  q6: string;
  q7: string;
  q8: string;
}

const PersonalityTest: React.FC = () => {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Answers>({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: '',
    q6: '',
    q7: '',
    q8: ''
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.assessmentCompleted) {
      navigate('/jobseeker/dashboard');
    }
  }, [navigate]);

  const questions = [
    { id: 'q1', text: 'I prefer working in a team rather than alone' },
    { id: 'q2', text: 'I enjoy creative and artistic tasks' },
    { id: 'q3', text: 'I like to work independently without supervision' },
    { id: 'q4', text: 'I enjoy analyzing data and solving complex problems' },
    { id: 'q5', text: 'I am comfortable leading group discussions' },
    { id: 'q6', text: 'I like thinking outside the box' },
    { id: 'q7', text: 'I prefer to make my own decisions' },
    { id: 'q8', text: 'I pay close attention to details' }
  ];

  const options = [
    'Strongly Agree',
    'Agree',
    'Neutral',
    'Disagree',
    'Strongly Disagree'
  ];

  const handleChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check if all questions are answered
    const allAnswered = Object.values(answers).every(answer => answer !== '');
    if (!allAnswered) {
      alert('Please answer all questions before submitting');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/assessment', { answers });
      
      alert(`Assessment completed! Your personality type: ${response.data.result}`);
      
      // Update user in localStorage
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      user.assessmentCompleted = true;
      localStorage.setItem('user', JSON.stringify(user));
      
      navigate('/jobseeker/dashboard');
    } catch (err: any) {
      console.error('Assessment error:', err);
      alert(err.response?.data?.message || 'Error submitting assessment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="test-container">
            <h2 className="text-center mb-4">Personality Assessment</h2>
            <p className="text-center mb-4">
              Please answer all questions honestly. This will help us match you with the right employers.
            </p>

            <form onSubmit={handleSubmit}>
              {questions.map((question, index) => (
                <div key={question.id} className="question-card">
                  <h5>
                    {index + 1}. {question.text}
                  </h5>
                  {options.map(option => (
                    <div key={option} className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name={question.id}
                        id={`${question.id}-${option}`}
                        value={option}
                        checked={answers[question.id as keyof Answers] === option}
                        onChange={(e) => handleChange(question.id, e.target.value)}
                        aria-label={`${question.text} - ${option}`}
                      />
                      <label className="form-check-label" htmlFor={`${question.id}-${option}`}>
                        {option}
                      </label>
                    </div>
                  ))}
                </div>
              ))}

              <div className="text-center mt-4">
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit Assessment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalityTest;