import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../utils/api';

const JobDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      const response = await api.get(`/jobs/${id}`);
      setJob(response.data);
    } catch (err) {
      console.error('Error fetching job details:', err);
      alert('Error loading job details');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!coverLetter.trim()) {
      alert('Please write a cover letter');
      return;
    }

    setApplying(true);

    try {
      await api.post('/applications', {
        jobId: id,
        coverLetter
      });

      alert('Application submitted successfully!');
      navigate('/my-applications');
    } catch (err: any) {
      console.error('Error applying for job:', err);
      alert(err.response?.data?.message || 'Error submitting application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar userType="jobseeker" />
        <div className="container mt-5">
          <div className="text-center">
            <div className="loader"></div>
          </div>
        </div>
      </>
    );
  }

  if (!job) {
    return (
      <>
        <Navbar userType="jobseeker" />
        <div className="container mt-5">
          <div className="alert alert-danger">Job not found</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar userType="jobseeker" />
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-8">
            <div className="card card-custom">
              <div className="card-body">
                <h2>{job.jobTitle}</h2>
                <h5 className="text-primary">{job.employerId?.companyName}</h5>
                <p className="text-muted">
                  Posted on: {new Date(job.postedDate).toLocaleDateString()}
                </p>

                <hr />

                <h5>Job Description</h5>
                <p>{job.jobDescription}</p>

                <h5 className="mt-4">Required Skills</h5>
                <div className="skills mb-3">
                  {job.requiredSkills.map((skill: string, index: number) => (
                    <span key={index} className="skill-badge">{skill}</span>
                  ))}
                </div>

                <div className="row mt-4">
                  <div className="col-md-6">
                    <p><strong>Salary Range:</strong> {job.salaryRange}</p>
                    <p><strong>Job Type:</strong> {job.jobType}</p>
                  </div>
                  <div className="col-md-6">
                    <p><strong>Location:</strong> {job.location || 'Not specified'}</p>
                    <p><strong>Experience:</strong> {job.experience || 'Not specified'}</p>
                  </div>
                </div>

                <hr />

                <h5>Company Description</h5>
                <p>{job.employerId?.companyDescription || 'No description available'}</p>

                <hr />

                <h5>Apply for this Position</h5>
                <div className="form-group mt-3">
                  <label htmlFor="coverLetter">Cover Letter</label>
                  <textarea
                    id="coverLetter"
                    className="form-control"
                    rows={5}
                    placeholder="Write a brief cover letter explaining why you're a good fit for this role..."
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    aria-label="Cover Letter"
                  />
                </div>

                <div className="mt-4">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleApply}
                    disabled={applying}
                  >
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <button
                    className="btn btn-secondary btn-lg ms-3"
                    onClick={() => navigate('/jobs')}
                  >
                    Back to Jobs
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card card-custom">
              <div className="card-body">
                <h5>Contact Information</h5>
                <p><strong>Email:</strong> {job.employerId?.email}</p>
                <p><strong>Phone:</strong> {job.employerId?.phoneNumber}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobDetails;