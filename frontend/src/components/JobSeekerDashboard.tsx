import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../utils/api';

const JobSeekerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    totalApplications: 0,
    pendingApplications: 0,
    totalJobs: 0
  });
  const [recentJobs, setRecentJobs] = useState<any[]>([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (!storedUser.id) {
      navigate('/login');
      return;
    }

    if (!storedUser.assessmentCompleted) {
      navigate('/personality-test');
      return;
    }

    setUser(storedUser);
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      // Fetch applications
      const appResponse = await api.get('/applications/my-applications');
      const applications = appResponse.data;
      
      // Fetch jobs
      const jobsResponse = await api.get('/jobs');
      const jobs = jobsResponse.data;

      setStats({
        totalApplications: applications.length,
        pendingApplications: applications.filter((app: any) => app.status === 'pending').length,
        totalJobs: jobs.length
      });

      setRecentJobs(jobs.slice(0, 5));
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  return (
    <>
      <Navbar userType="jobseeker" />
      <div className="container dashboard-container">
        <div className="dashboard-header">
          <h2>Welcome back, {user?.firstName}!</h2>
          <p className="text-muted">Here's what's happening with your job search</p>
        </div>

        <div className="row">
          <div className="col-md-4">
            <div className="stats-card">
              <h3>{stats.totalApplications}</h3>
              <p>Total Applications</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stats-card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
              <h3>{stats.pendingApplications}</h3>
              <p>Pending Applications</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stats-card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
              <h3>{stats.totalJobs}</h3>
              <p>Available Jobs</p>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-md-12">
            <div className="card card-custom">
              <div className="card-body">
                <h4 className="mb-4">Quick Actions</h4>
                <div className="row">
                  <div className="col-md-3">
                    <button 
                      className="btn btn-primary w-100 mb-2"
                      onClick={() => navigate('/jobs')}
                    >
                      Browse Jobs
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button 
                      className="btn btn-success w-100 mb-2"
                      onClick={() => navigate('/my-applications')}
                    >
                      View Applications
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button 
                      className="btn btn-info w-100 mb-2"
                      onClick={() => navigate('/profile')}
                    >
                      Edit Profile
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button 
                      className="btn btn-warning w-100 mb-2"
                      onClick={() => navigate('/messages')}
                    >
                      Messages
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-md-12">
            <div className="card card-custom">
              <div className="card-body">
                <h4 className="mb-4">Recent Job Openings</h4>
                {recentJobs.length === 0 ? (
                  <p className="text-muted">No jobs available at the moment</p>
                ) : (
                  recentJobs.map(job => (
                    <div key={job._id} className="job-card">
                      <h5>{job.jobTitle}</h5>
                      <p className="company-name">{job.employerId?.companyName}</p>
                      <p>{job.jobDescription.substring(0, 100)}...</p>
                      <div className="skills">
                        {job.requiredSkills.map((skill: string, index: number) => (
                          <span key={index} className="skill-badge">{skill}</span>
                        ))}
                      </div>
                      <button 
                        className="btn btn-primary btn-sm mt-2"
                        onClick={() => navigate(`/jobs/${job._id}`)}
                      >
                        View Details
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobSeekerDashboard;