import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../utils/api';

const EmployerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0
  });
  const [myJobs, setMyJobs] = useState<any[]>([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (!storedUser.id) {
      navigate('/login');
      return;
    }

    setUser(storedUser);
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      // Fetch employer's jobs
      const jobsResponse = await api.get('/jobs/my-jobs');
      const jobs = jobsResponse.data;

      // Fetch applications
      const appResponse = await api.get('/applications/job');
      const applications = appResponse.data;

      setStats({
        totalJobs: jobs.length,
        activeJobs: jobs.filter((job: any) => job.isActive).length,
        totalApplications: applications.length
      });

      setMyJobs(jobs);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }

    try {
      await api.delete(`/jobs/${jobId}`);
      alert('Job deleted successfully');
      fetchDashboardData();
    } catch (err) {
      console.error('Error deleting job:', err);
      alert('Error deleting job');
    }
  };

  return (
    <>
      <Navbar userType="employer" />
      <div className="container dashboard-container">
        <div className="dashboard-header">
          <h2>Welcome back, {user?.firstName}!</h2>
          <p className="text-muted">{user?.companyName}</p>
        </div>

        <div className="row">
          <div className="col-md-4">
            <div className="stats-card">
              <h3>{stats.totalJobs}</h3>
              <p>Total Job Posts</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stats-card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
              <h3>{stats.activeJobs}</h3>
              <p>Active Jobs</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stats-card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
              <h3>{stats.totalApplications}</h3>
              <p>Total Applications</p>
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
                      onClick={() => navigate('/create-job')}
                    >
                      Post New Job
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button 
                      className="btn btn-success w-100 mb-2"
                      onClick={() => navigate('/applicants')}
                    >
                      View All Applicants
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
                <h4 className="mb-4">My Job Postings</h4>
                {myJobs.length === 0 ? (
                  <div className="text-center">
                    <p className="text-muted">You haven't posted any jobs yet</p>
                    <button 
                      className="btn btn-primary"
                      onClick={() => navigate('/create-job')}
                    >
                      Post Your First Job
                    </button>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Job Title</th>
                          <th>Salary Range</th>
                          <th>Posted Date</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myJobs.map(job => (
                          <tr key={job._id}>
                            <td>{job.jobTitle}</td>
                            <td>{job.salaryRange}</td>
                            <td>{new Date(job.postedDate).toLocaleDateString()}</td>
                            <td>
                              <span className={`badge ${job.isActive ? 'bg-success' : 'bg-secondary'}`}>
                                {job.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                            <td>
                              <button 
                                className="btn btn-sm btn-info me-2"
                                onClick={() => navigate(`/applicants/${job._id}`)}
                              >
                                View Applicants
                              </button>
                              <button 
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDeleteJob(job._id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployerDashboard;