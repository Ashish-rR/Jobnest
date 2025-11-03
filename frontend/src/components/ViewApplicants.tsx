import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../utils/api';

const ViewApplicants: React.FC = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applicants, setApplicants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplicants();
  }, [jobId]);

  const fetchApplicants = async () => {
    try {
      const url = jobId ? `/applications/job/${jobId}` : '/applications/job';
      const response = await api.get(url);
      setApplicants(response.data);
    } catch (err) {
      console.error('Error fetching applicants:', err);
      alert('Error loading applicants');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (applicationId: string, status: string) => {
    try {
      await api.put(`/applications/${applicationId}`, { status });
      alert('Application status updated');
      fetchApplicants();
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Error updating application status');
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
      <Navbar userType="employer" />
      <div className="container mt-4">
        <h2 className="mb-4">
          {jobId ? 'Job Applicants' : 'All Applicants'}
        </h2>

        {loading ? (
          <div className="text-center">
            <div className="loader"></div>
          </div>
        ) : applicants.length === 0 ? (
          <div className="alert alert-info">
            No applications received yet
          </div>
        ) : (
          <div className="row">
            {applicants.map(app => (
              <div key={app._id} className="col-md-12 mb-3">
                <div className="applicant-card">
                  <div className="row">
                    <div className="col-md-8">
                      <div className="applicant-name">
                        {app.jobSeekerId?.firstName} {app.jobSeekerId?.lastName}
                      </div>
                      <p><strong>Email:</strong> {app.jobSeekerId?.email}</p>
                      <p><strong>Phone:</strong> {app.jobSeekerId?.phoneNumber}</p>
                      <p><strong>Applied for:</strong> {app.jobId?.jobTitle}</p>
                      <p>
                        <strong>Applied on:</strong>{' '}
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </p>
                      
                      {app.jobSeekerId?.skills && app.jobSeekerId.skills.length > 0 && (
                        <div className="mb-2">
                          <strong>Skills:</strong>{' '}
                          {app.jobSeekerId.skills.map((skill: string, index: number) => (
                            <span key={index} className="skill-badge">{skill}</span>
                          ))}
                        </div>
                      )}

                      {app.jobSeekerId?.personalityResult && (
                        <p>
                          <strong>Personality Type:</strong> {app.jobSeekerId.personalityResult}
                        </p>
                      )}

                      <p>
                        <strong>Experience:</strong> {app.jobSeekerId?.experience || 'Not specified'}
                      </p>

                      <div className="mt-2">
                        <strong>Cover Letter:</strong>
                        <p className="text-muted">{app.coverLetter}</p>
                      </div>
                    </div>

                    <div className="col-md-4 text-end">
                      <span className={`status-badge ${getStatusBadgeClass(app.status)}`}>
                        {app.status.toUpperCase()}
                      </span>

                      <div className="mt-3">
                        <div className="btn-group-vertical w-100">
                          <button
                            className="btn btn-sm btn-info mb-2"
                            onClick={() => updateStatus(app._id, 'reviewed')}
                            disabled={app.status === 'reviewed'}
                          >
                            Mark as Reviewed
                          </button>
                          <button
                            className="btn btn-sm btn-success mb-2"
                            onClick={() => updateStatus(app._id, 'accepted')}
                            disabled={app.status === 'accepted'}
                          >
                            Accept
                          </button>
                          <button
                            className="btn btn-sm btn-danger mb-2"
                            onClick={() => updateStatus(app._id, 'rejected')}
                            disabled={app.status === 'rejected'}
                          >
                            Reject
                          </button>
                        </div>
                      </div>

                      {app.jobSeekerId?.resumeFile?.filePath && (
                        <div className="mt-3">
                          <a
                            href={`http://localhost:5000/${app.jobSeekerId.resumeFile.filePath}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-outline-primary w-100"
                          >
                            View Resume
                          </a>
                        </div>
                      )}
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

export default ViewApplicants;