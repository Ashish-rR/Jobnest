import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../utils/api';

const MyApplications: React.FC = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications/my-applications');
      setApplications(response.data);
    } catch (err) {
      console.error('Error fetching applications:', err);
      alert('Error loading applications');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'reviewed':
        return 'status-reviewed';
      case 'accepted':
        return 'status-accepted';
      case 'rejected':
        return 'status-rejected';
      default:
        return 'status-pending';
    }
  };

  return (
    <>
      <Navbar userType="jobseeker" />
      <div className="container mt-4">
        <h2 className="mb-4">My Applications</h2>

        {loading ? (
          <div className="text-center">
            <div className="loader"></div>
          </div>
        ) : applications.length === 0 ? (
          <div className="alert alert-info">
            You haven't applied for any jobs yet.{' '}
            <button className="btn btn-link" onClick={() => navigate('/jobs')}>
              Browse Jobs
            </button>
          </div>
        ) : (
          <div className="row">
            {applications.map(app => (
              <div key={app._id} className="col-md-12 mb-3">
                <div className="card card-custom">
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-8">
                        <h5>{app.jobId?.jobTitle}</h5>
                        <p className="text-muted">
                          <strong>{app.employerId?.companyName}</strong>
                        </p>
                        <p>
                          <strong>Applied on:</strong>{' '}
                          {new Date(app.appliedDate).toLocaleDateString()}
                        </p>
                        <p>
                          <strong>Salary:</strong> {app.jobId?.salaryRange}
                        </p>
                        <p>
                          <strong>Cover Letter:</strong> {app.coverLetter}
                        </p>
                      </div>
                      <div className="col-md-4 text-end">
                        <span className={`status-badge ${getStatusBadgeClass(app.status)}`}>
                          {app.status.toUpperCase()}
                        </span>
                        <div className="mt-3">
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => navigate(`/jobs/${app.jobId._id}`)}
                          >
                            View Job
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default MyApplications;