import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../utils/api';

const ProfileView: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [userType, setUserType] = useState('');
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (!storedUser.id) {
      navigate('/login');
      return;
    }

    setUserType(storedUser.userType);
    fetchProfile(storedUser.userType);
  }, [navigate]);

  const fetchProfile = async (type: string) => {
    try {
      const endpoint = type === 'jobseeker' 
        ? '/users/jobseeker/profile' 
        : '/users/employer/profile';
      
      const response = await api.get(endpoint);
      setUser(response.data);
      setFormData(response.data);
    } catch (err) {
      console.error('Error fetching profile:', err);
      alert('Error loading profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const skills = e.target.value.split(',').map(s => s.trim());
    setFormData((prev: any) => ({ ...prev, skills }));
  };

  const handleSave = async () => {
    try {
      const endpoint = userType === 'jobseeker'
        ? '/users/jobseeker/profile'
        : '/users/employer/profile';

      let dataToSend: any = {};

      if (userType === 'jobseeker') {
        dataToSend = {
          skills: formData.skills,
          experience: formData.experience,
          preferences: formData.preferences,
          socialLinks: formData.socialLinks
        };
      } else {
        dataToSend = {
          companyDescription: formData.companyDescription,
          companyCulture: formData.companyCulture,
          companyValues: formData.companyValues
        };
      }

      await api.put(endpoint, dataToSend);
      alert('Profile updated successfully');
      setEditing(false);
      fetchProfile(userType);
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Error updating profile');
    }
  };

  if (loading) {
    return (
      <>
        <Navbar userType={userType} />
        <div className="container mt-5">
          <div className="text-center">
            <div className="loader"></div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar userType={userType} />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card card-custom">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h2>My Profile</h2>
                  {!editing ? (
                    <button className="btn btn-primary" onClick={() => setEditing(true)}>
                      Edit Profile
                    </button>
                  ) : (
                    <div>
                      <button className="btn btn-success me-2" onClick={handleSave}>
                        Save
                      </button>
                      <button className="btn btn-secondary" onClick={() => setEditing(false)}>
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                {userType === 'jobseeker' ? (
                  <>
                    <div className="mb-3">
                      <strong>Name:</strong> {user.firstName} {user.lastName}
                    </div>
                    <div className="mb-3">
                      <strong>Email:</strong> {user.email}
                    </div>
                    <div className="mb-3">
                      <strong>Phone:</strong> {user.phoneNumber}
                    </div>

                    {editing ? (
                      <>
                        <div className="form-group mb-3">
                          <label>Skills (comma separated)</label>
                          <input
                            type="text"
                            className="form-control"
                            value={formData.skills?.join(', ') || ''}
                            onChange={handleSkillsChange}
                          />
                        </div>

                        <div className="form-group mb-3">
                          <label>Experience</label>
                          <textarea
                            className="form-control"
                            name="experience"
                            value={formData.experience || ''}
                            onChange={handleChange}
                            rows={3}
                          />
                        </div>

                        <div className="form-group mb-3">
                          <label>Job Preferences</label>
                          <textarea
                            className="form-control"
                            name="preferences"
                            value={formData.preferences || ''}
                            onChange={handleChange}
                            rows={3}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="mb-3">
                          <strong>Skills:</strong>{' '}
                          {user.skills && user.skills.length > 0 ? (
                            <div className="skills mt-2">
                              {user.skills.map((skill: string, index: number) => (
                                <span key={index} className="skill-badge">{skill}</span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-muted">Not specified</span>
                          )}
                        </div>

                        <div className="mb-3">
                          <strong>Experience:</strong>{' '}
                          {user.experience || <span className="text-muted">Not specified</span>}
                        </div>

                        <div className="mb-3">
                          <strong>Preferences:</strong>{' '}
                          {user.preferences || <span className="text-muted">Not specified</span>}
                        </div>

                        <div className="mb-3">
                          <strong>Personality Type:</strong>{' '}
                          {user.personalityResult || <span className="text-muted">Assessment not completed</span>}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <div className="mb-3">
                      <strong>Name:</strong> {user.firstName} {user.lastName}
                    </div>
                    <div className="mb-3">
                      <strong>Company Name:</strong> {user.companyName}
                    </div>
                    <div className="mb-3">
                      <strong>Email:</strong> {user.email}
                    </div>
                    <div className="mb-3">
                      <strong>Phone:</strong> {user.phoneNumber}
                    </div>

                    {editing ? (
                      <>
                        <div className="form-group mb-3">
                          <label>Company Description</label>
                          <textarea
                            className="form-control"
                            name="companyDescription"
                            value={formData.companyDescription || ''}
                            onChange={handleChange}
                            rows={4}
                          />
                        </div>

                        <div className="form-group mb-3">
                          <label>Company Culture</label>
                          <textarea
                            className="form-control"
                            name="companyCulture"
                            value={formData.companyCulture || ''}
                            onChange={handleChange}
                            rows={3}
                          />
                        </div>

                        <div className="form-group mb-3">
                          <label>Company Values</label>
                          <textarea
                            className="form-control"
                            name="companyValues"
                            value={formData.companyValues || ''}
                            onChange={handleChange}
                            rows={3}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="mb-3">
                          <strong>Company Description:</strong>{' '}
                          {user.companyDescription || <span className="text-muted">Not specified</span>}
                        </div>

                        <div className="mb-3">
                          <strong>Company Culture:</strong>{' '}
                          {user.companyCulture || <span className="text-muted">Not specified</span>}
                        </div>

                        <div className="mb-3">
                          <strong>Company Values:</strong>{' '}
                          {user.companyValues || <span className="text-muted">Not specified</span>}
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileView;