import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../utils/api';

const JobList: React.FC = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await api.get('/jobs');
      setJobs(response.data);
    } catch (err) {
      console.error('Error fetching jobs:', err);
      alert('Error loading jobs');
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(job =>
    job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.employerId?.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.requiredSkills.some((skill: string) => 
      skill.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <>
      <Navbar userType="jobseeker" />
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-12">
            <h2 className="mb-4">Browse Job Openings</h2>
            
            <div className="mb-4">
              <input
                type="text"
                className="form-control"
                placeholder="Search jobs by title, company, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search jobs"
              />
            </div>

            {loading ? (
              <div className="text-center">
                <div className="loader"></div>
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="alert alert-info">
                No jobs found matching your search
              </div>
            ) : (
              <div className="row">
                {filteredJobs.map(job => (
                  <div key={job._id} className="col-md-6 mb-3">
                    <div className="job-card">
                      <h5>{job.jobTitle}</h5>
                      <p className="company-name">
                        <strong>{job.employerId?.companyName}</strong>
                      </p>
                      <p className="text-muted mb-2">
                        <small>Posted: {new Date(job.postedDate).toLocaleDateString()}</small>
                      </p>
                      <p>{job.jobDescription.substring(0, 150)}...</p>
                      <p><strong>Salary:</strong> {job.salaryRange}</p>
                      <p><strong>Location:</strong> {job.location || 'Not specified'}</p>
                      <div className="skills mb-3">
                        <strong>Skills:</strong>{' '}
                        {job.requiredSkills.map((skill: string, index: number) => (
                          <span key={index} className="skill-badge">{skill}</span>
                        ))}
                      </div>
                      <button
                        className="btn btn-primary"
                        onClick={() => navigate(`/jobs/${job._id}`)}
                      >
                        View Details & Apply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default JobList;