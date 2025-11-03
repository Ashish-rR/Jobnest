import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [userTypeSelected, setUserTypeSelected] = useState<string>('');

  const handleGetStarted = () => {
    setShowLogin(true);
  };

  const closeModal = () => {
    setShowLogin(false);
    setUserTypeSelected('');
  };

  const handleUserTypeSelect = (type: string) => {
    setUserTypeSelected(type);
  };

  const handleProceedToSignup = () => {
    if (userTypeSelected === 'jobseeker') {
      navigate('/signup/jobseeker');
    } else if (userTypeSelected === 'employer') {
      navigate('/signup/employer');
    }
  };

  const handleProceedToLogin = () => {
    navigate('/login', { state: { userType: userTypeSelected } });
  };

  const featuresData = [
    {
      title: 'Smart Job Matching',
      description: 'Find jobs that match your skills and preferences',
      icon: '🎯'
    },
    {
      title: 'Personality Test',
      description: 'Discover your cultural fit with companies',
      icon: '🧠'
    },
    {
      title: 'Easy Apply',
      description: 'Apply to multiple jobs with one click',
      icon: '📝'
    },
    {
      title: 'Real-time Chat',
      description: 'Connect directly with employers',
      icon: '💬'
    }
  ];

  const statsData = [
    { number: '5000+', label: 'Active Jobs' },
    { number: '300+', label: 'Companies' },
    { number: '10K+', label: 'Job Seekers' },
    { number: '85%', label: 'Success Rate' }
  ];

  return (
    <>
      <div className={`home-page ${showLogin ? 'blur-background' : ''}`}>
        {/* Header Section */}
        <header className="home-header">
          <div className="container">
            <nav className="navbar">
              <div className="navbar-brand-custom">
                <h2>Jobnest</h2>
              </div>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <section className="hero-section-home">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h1 className="hero-title-home">
                  Connect with Your Dream Job
                </h1>
                <p className="hero-desc">
                  Jobnest helps job seekers and employers find the perfect match based on skills, 
                  experience, and cultural fit. Start your journey today.
                </p>
                <button 
                  className="btn btn-primary btn-lg get-started-btn"
                  onClick={handleGetStarted}
                >
                  Get Started →
                </button>
              </div>
              <div className="col-md-6 text-center">
                <div className="hero-image-placeholder">
                  <div className="illustration-box">
                    <span className="illustration-icon">💼</span>
                    <p className="illustration-text">Find Your Perfect Match</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section-home">
          <div className="container">
            <div className="row text-center">
              {statsData.map((stat, idx) => (
                <div key={idx} className="col-md-3 col-sm-6 mb-4">
                  <div className="stat-box">
                    <h3 className="stat-number">{stat.number}</h3>
                    <p className="stat-label">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section-home">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="section-title">Why Choose Jobnest?</h2>
              <p className="section-subtitle">Everything you need to find the perfect job or candidate</p>
            </div>
            <div className="row">
              {featuresData.map((feature, idx) => (
                <div key={idx} className="col-md-3 col-sm-6 mb-4">
                  <div className="feature-box">
                    <div className="feature-icon-home">{feature.icon}</div>
                    <h5 className="feature-title">{feature.title}</h5>
                    <p className="feature-desc">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="how-it-works-section">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="section-title">How It Works</h2>
            </div>
            <div className="row">
              <div className="col-md-4 mb-4">
                <div className="step-box">
                  <div className="step-number">1</div>
                  <h5>Create Profile</h5>
                  <p>Sign up and build your professional profile</p>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="step-box">
                  <div className="step-number">2</div>
                  <h5>Take Assessment</h5>
                  <p>Complete personality test for better matches</p>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="step-box">
                  <div className="step-number">3</div>
                  <h5>Get Matched</h5>
                  <p>Apply to jobs or review candidates</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="home-footer">
          <div className="container text-center">
            <p>&copy; 2024 Jobnest. All rights reserved.</p>
          </div>
        </footer>
      </div>

      {/* Login Modal Overlay */}
      {showLogin && (
        <div className="login-modal-overlay" onClick={closeModal}>
          <div className="login-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={closeModal}>×</button>
            
            <h3 className="text-center mb-4">Welcome to Jobnest</h3>
            
            {!userTypeSelected ? (
              <div>
                <p className="text-center mb-4">Please select your role to continue</p>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <button
                      className="btn btn-outline-primary w-100 role-select-btn"
                      onClick={() => handleUserTypeSelect('jobseeker')}
                    >
                      <div className="role-icon">👤</div>
                      <div>Job Seeker</div>
                      <small>Looking for a job</small>
                    </button>
                  </div>
                  <div className="col-md-6 mb-3">
                    <button
                      className="btn btn-outline-primary w-100 role-select-btn"
                      onClick={() => handleUserTypeSelect('employer')}
                    >
                      <div className="role-icon">🏢</div>
                      <div>Employer</div>
                      <small>Hiring candidates</small>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-center mb-4">
                  You selected: <strong>{userTypeSelected === 'jobseeker' ? 'Job Seeker' : 'Employer'}</strong>
                </p>
                <div className="d-grid gap-2">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleProceedToLogin}
                  >
                    Login
                  </button>
                  <button
                    className="btn btn-outline-primary btn-lg"
                    onClick={handleProceedToSignup}
                  >
                    Create New Account
                  </button>
                  <button
                    className="btn btn-link"
                    onClick={() => setUserTypeSelected('')}
                  >
                    ← Back
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default HomePage;