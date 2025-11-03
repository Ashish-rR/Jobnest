import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const handleJobSeekerClick = () => {
    navigate('/login', { state: { userType: 'jobseeker' } });
  };

  const handleEmployerClick = () => {
    navigate('/login', { state: { userType: 'employer' } });
  };

  return (
    <div className="landing-container">
      <div className="landing-card">
        <h1 className="landing-title">Welcome to Jobnest</h1>
        <p className="landing-subtitle">
          Connect job seekers with employers based on skills, preferences, and cultural fit
        </p>
        <div className="mt-4">
          <button 
            className="btn btn-landing btn-jobseeker"
            onClick={handleJobSeekerClick}
            aria-label="I'm a Job Seeker"
          >
            I'm a Job Seeker
          </button>
          <button 
            className="btn btn-landing btn-employer"
            onClick={handleEmployerClick}
            aria-label="I'm an Employer"
          >
            I'm an Employer
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;