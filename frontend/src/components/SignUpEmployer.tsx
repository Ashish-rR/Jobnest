import React, { ChangeEvent, FormEvent, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';

interface FileTypes {
  file: File | null;
  fileName: string;
  fileType: string;
  size: number;
}

interface UserFormData {
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  file: FileTypes;
  password: string;
  companyDescription: string;
}

interface FormError {
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  password: string;
  file: string;
  companyDescription: string;
}

const SignUpEmployer: React.FC = () => {
  const navigate = useNavigate();

  const [UserFormData, setUserFormData] = useState<UserFormData>({
    firstName: '',
    lastName: '',
    companyName: '',
    email: '',
    phoneNumber: '',
    file: {
      file: null,
      fileName: '',
      fileType: '',
      size: 0
    },
    password: '',
    companyDescription: ''
  });

  const [FormError, setFormError] = useState<FormError>({
    firstName: '',
    lastName: '',
    companyName: '',
    email: '',
    phoneNumber: '',
    password: '',
    file: '',
    companyDescription: ''
  });

  const messages = {
    required: 'this field is required'
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserFormData((prev) => ({ ...prev, [name]: value }));

    setFormError((prev) => {
      const newError = { ...prev };

      if (name === 'firstName') {
        if (!value) {
          newError.firstName = messages.required;
        } else if (value.length < 4) {
          newError.firstName = 'Name should be greater than 4';
        } else {
          newError.firstName = '';
        }
      }

      if (name === 'lastName') {
        if (!value) {
          newError.lastName = messages.required;
        } else if (value.length < 4) {
          newError.lastName = 'Name should be greater than 4';
        } else {
          newError.lastName = '';
        }
      }

      if (name === 'companyName') {
        if (!value) {
          newError.companyName = messages.required;
        } else if (value.length < 3) {
          newError.companyName = 'Company name should be greater than 3';
        } else {
          newError.companyName = '';
        }
      }

      if (name === 'email') {
        if (!value) {
          newError.email = messages.required;
        } else {
          newError.email = '';
        }
      }

      if (name === 'phoneNumber') {
        const phoneRegex = /^[0-9]{10}$/;
        if (!value) {
          newError.phoneNumber = messages.required;
        } else if (!phoneRegex.test(value)) {
          newError.phoneNumber = 'phone number should be 10 digits';
        } else {
          newError.phoneNumber = '';
        }
      }

      if (name === 'password') {
        if (!value) {
          newError.password = messages.required;
        } else if (value.length < 4) {
          newError.password = 'length should be more than 4';
        } else {
          newError.password = '';
        }
      }

      return newError;
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const allowedFileTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];

    if (!allowedFileTypes.includes(selectedFile.type)) {
      setFormError(prev => ({ ...prev, file: 'Invalid file type. Upload image only.' }));
      return;
    }

    if (selectedFile.size > 2 * 1024 * 1024) {
      setFormError(prev => ({ ...prev, file: 'File too large. Max 2 MB allowed.' }));
      return;
    }

    setUserFormData(prev => ({
      ...prev,
      file: {
        file: selectedFile,
        fileName: selectedFile.name,
        fileType: selectedFile.type,
        size: selectedFile.size
      }
    }));

    setFormError(prev => ({ ...prev, file: '' }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append('firstName', UserFormData.firstName);
      formData.append('lastName', UserFormData.lastName);
      formData.append('companyName', UserFormData.companyName);
      formData.append('email', UserFormData.email);
      formData.append('phoneNumber', UserFormData.phoneNumber);
      formData.append('password', UserFormData.password);
      formData.append('companyDescription', UserFormData.companyDescription);

      if (UserFormData.file.file) {
        formData.append('file', UserFormData.file.file);
      }

      const response = await api.post('/auth/register/employer', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Registration successful! Please login.');
      navigate('/login', { state: { userType: 'employer' } });
    } catch (err: any) {
      console.error('Registration error:', err);
      alert(err.response?.data?.message || 'Something went wrong during registration');
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow p-4">
            <h2 className="card-title text-center mb-4">Sign Up - Employer</h2>
            <form className="mt-3" onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label className="form-label mt-3" htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="form-control"
                      value={UserFormData.firstName}
                      onChange={handleChange}
                      aria-label="First Name"
                    />
                    {FormError.firstName && <div className="error-text">{FormError.firstName}</div>}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label className="form-label mt-3" htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="form-control"
                      value={UserFormData.lastName}
                      onChange={handleChange}
                      aria-label="Last Name"
                    />
                    {FormError.lastName && <div className="error-text">{FormError.lastName}</div>}
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label mt-3" htmlFor="companyName">Company Name</label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  className="form-control"
                  value={UserFormData.companyName}
                  onChange={handleChange}
                  aria-label="Company Name"
                />
                {FormError.companyName && <div className="error-text">{FormError.companyName}</div>}
              </div>

              <div className="form-group">
                <label className="form-label mt-3" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  value={UserFormData.email}
                  onChange={handleChange}
                  aria-label="Email"
                />
                {FormError.email && <div className="error-text">{FormError.email}</div>}
              </div>

              <div className="form-group">
                <label className="form-label mt-3" htmlFor="phoneNumber">Phone Number</label>
                <input
                  id="phoneNumber"
                  type="text"
                  name="phoneNumber"
                  className="form-control"
                  value={UserFormData.phoneNumber}
                  onChange={handleChange}
                  aria-label="Phone Number"
                />
                {FormError.phoneNumber && <div className="error-text">{FormError.phoneNumber}</div>}
              </div>

              <div className="form-group">
                <label className="form-label mt-3" htmlFor="file">Company Logo</label>
                <input
                  id="file"
                  type="file"
                  name="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleFileChange}
                  aria-label="Company Logo"
                />
                {FormError.file && <div className="error-text">{FormError.file}</div>}
              </div>

              <div className="form-group">
                <label className="form-label mt-3" htmlFor="companyDescription">Company Description</label>
                <textarea
                  id="companyDescription"
                  name="companyDescription"
                  className="form-control"
                  rows={3}
                  value={UserFormData.companyDescription}
                  onChange={handleChange}
                  aria-label="Company Description"
                />
              </div>

              <div className="form-group">
                <label className="form-label mt-3" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  className="form-control"
                  value={UserFormData.password}
                  onChange={handleChange}
                  aria-label="Password"
                />
                {FormError.password && <div className="error-text">{FormError.password}</div>}
              </div>

              <div className="text-center mt-4">
                <button className="btn btn-primary w-100">Submit</button>
              </div>
            </form>

            <div className="text-center mt-3">
              <p>
                Already have an account?{' '}
                <Link to="/login" state={{ userType: 'employer' }}>
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpEmployer;