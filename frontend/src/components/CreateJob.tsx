import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../utils/api';

const CreateJob: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    jobTitle: '',
    jobDescription: '',
    requiredSkills: '',
    salaryRange: '',
    location: '',
    jobType: 'Full-time',
    experience: ''
  });

  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev: any) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = 'Job title is required';
    }

    if (!formData.jobDescription.trim()) {
      newErrors.jobDescription = 'Job description is required';
    }

    if (!formData.requiredSkills.trim()) {
      newErrors.requiredSkills = 'Required skills are required';
    }

    if (!formData.salaryRange.trim()) {
      newErrors.salaryRange = 'Salary range is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const skillsArray = formData.requiredSkills.split(',').map(skill => skill.trim());
      
      await api.post('/jobs', {
        ...formData,
        requiredSkills: skillsArray
      });

      alert('Job posted successfully!');
      navigate('/employer/dashboard');
    } catch (err: any) {
      console.error('Error creating job:', err);
      alert(err.response?.data?.message || 'Error posting job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar userType="employer" />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card card-custom">
              <div className="card-body">
                <h2 className="mb-4">Post a New Job</h2>

                <form onSubmit={handleSubmit}>
                  <div className="form-group mb-3">
                    <label htmlFor="jobTitle">Job Title *</label>
                    <input
                      type="text"
                      id="jobTitle"
                      name="jobTitle"
                      className="form-control"
                      value={formData.jobTitle}
                      onChange={handleChange}
                      aria-label="Job Title"
                    />
                    {errors.jobTitle && <div className="error-text">{errors.jobTitle}</div>}
                  </div>

                  <div className="form-group mb-3">
                    <label htmlFor="jobDescription">Job Description *</label>
                    <textarea
                      id="jobDescription"
                      name="jobDescription"
                      className="form-control"
                      rows={5}
                      value={formData.jobDescription}
                      onChange={handleChange}
                      aria-label="Job Description"
                    />
                    {errors.jobDescription && <div className="error-text">{errors.jobDescription}</div>}
                  </div>

                  <div className="form-group mb-3">
                    <label htmlFor="requiredSkills">Required Skills (comma separated) *</label>
                    <input
                      type="text"
                      id="requiredSkills"
                      name="requiredSkills"
                      className="form-control"
                      placeholder="e.g., JavaScript, React, Node.js"
                      value={formData.requiredSkills}
                      onChange={handleChange}
                      aria-label="Required Skills"
                    />
                    {errors.requiredSkills && <div className="error-text">{errors.requiredSkills}</div>}
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group mb-3">
                        <label htmlFor="salaryRange">Salary Range *</label>
                        <input
                          type="text"
                          id="salaryRange"
                          name="salaryRange"
                          className="form-control"
                          placeholder="e.g., $50,000 - $70,000"
                          value={formData.salaryRange}
                          onChange={handleChange}
                          aria-label="Salary Range"
                        />
                        {errors.salaryRange && <div className="error-text">{errors.salaryRange}</div>}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group mb-3">
                        <label htmlFor="location">Location</label>
                        <input
                          type="text"
                          id="location"
                          name="location"
                          className="form-control"
                          placeholder="e.g., New York, NY"
                          value={formData.location}
                          onChange={handleChange}
                          aria-label="Location"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group mb-3">
                        <label htmlFor="jobType">Job Type</label>
                        <select
                          id="jobType"
                          name="jobType"
                          className="form-control"
                          value={formData.jobType}
                          onChange={handleChange}
                          aria-label="Job Type"
                        >
                          <option value="Full-time">Full-time</option>
                          <option value="Part-time">Part-time</option>
                          <option value="Contract">Contract</option>
                          <option value="Internship">Internship</option>
                        </select>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group mb-3">
                        <label htmlFor="experience">Experience Required</label>
                        <input
                          type="text"
                          id="experience"
                          name="experience"
                          className="form-control"
                          placeholder="e.g., 2-3 years"
                          value={formData.experience}
                          onChange={handleChange}
                          aria-label="Experience"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={loading}
                    >
                      {loading ? 'Posting...' : 'Post Job'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-lg ms-3"
                      onClick={() => navigate('/employer/dashboard')}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateJob;