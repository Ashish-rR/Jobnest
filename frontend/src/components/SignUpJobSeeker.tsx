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
  email: string;
  phoneNumber: string;
  file: FileTypes;
  password: string;
}

interface FormError {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  file: string;
}

interface FormValid {
  firstName: boolean;
  lastName: boolean;
  email: boolean;
  phoneNumber: boolean;
  password: boolean;
  file: boolean;
}

const SignUpJobSeeker: React.FC = () => {
  const navigate = useNavigate();
  
  const [UserFormData, setUserFormData] = useState<UserFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    file: {
      file: null,
      fileName: '',
      fileType: '',
      size: 0
    },
    password: ''
  });

  const [FormError, setFormError] = useState<FormError>({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    file: ''
  });

  const [FormValid, setFormValid] = useState<FormValid>({
    firstName: false,
    lastName: false,
    email: false,
    phoneNumber: false,
    password: false,
    file: false
  });

  const messages = {
    required: 'this field is required'
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserFormData((prev) => ({ ...prev, [name]: value }));

    setFormError((prev) => {
      const newError = { ...prev };
      const newValid = { ...FormValid };

      if (name === 'firstName') {
        if (!value) {
          newError.firstName = messages.required;
          newValid.firstName = false;
        } else if (value.length < 4) {
          newError.firstName = 'Name should be greater than 4';
          newValid.firstName = false;
        } else {
          newError.firstName = '';
          newValid.firstName = true;
        }
      }

      if (name === 'lastName') {
        if (!value) {
          newError.lastName = messages.required;
          newValid.lastName = false;
        } else if (value.length < 4) {
          newError.lastName = 'Name should be greater than 4';
          newValid.lastName = false;
        } else {
          newError.lastName = '';
          newValid.lastName = true;
        }
      }

      if (name === 'email') {
        if (!value) {
          newError.email = messages.required;
          newValid.email = false;
        } else {
          newError.email = '';
          newValid.email = true;
        }
      }

      if (name === 'phoneNumber') {
        const phoneRegex = /^[0-9]{10}$/;
        if (!value) {
          newError.phoneNumber = messages.required;
          newValid.phoneNumber = false;
        } else if (!phoneRegex.test(value)) {
          newError.phoneNumber = 'phone number should be length of 10 digit and should be number';
          newValid.phoneNumber = false;
        } else {
          newError.phoneNumber = '';
          newValid.phoneNumber = true;
        }
      }

      if (name === 'password') {
        if (!value) {
          newError.password = messages.required;
          newValid.password = false;
        } else if (value.length < 4) {
          newError.password = 'length should be more than 4';
          newValid.password = false;
        } else {
          newError.password = '';
          newValid.password = true;
        }
      }

      setFormValid(newValid);
      return newError;
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const allowedFileTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-powerpoint'
    ];

    if (!allowedFileTypes.includes(selectedFile.type)) {
      setFormError(prev => ({ ...prev, file: 'Invalid file type. Upload PDF, DOC, or PPT only.' }));
      setFormValid(prev => ({ ...prev, file: false }));
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setFormError(prev => ({ ...prev, file: 'File too large. Max 5 MB allowed.' }));
      setFormValid(prev => ({ ...prev, file: false }));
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
    setFormValid(prev => ({ ...prev, file: true }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append('firstName', UserFormData.firstName);
      formData.append('lastName', UserFormData.lastName);
      formData.append('email', UserFormData.email);
      formData.append('phoneNumber', UserFormData.phoneNumber);
      formData.append('password', UserFormData.password);
      
      if (UserFormData.file.file) {
        formData.append('file', UserFormData.file.file);
      }

      const response = await api.post('/auth/register/jobseeker', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Registration successful! Please login.');
      navigate('/login', { state: { userType: 'jobseeker' } });
    } catch (err: any) {
      console.error('Registration error:', err);
      alert(err.response?.data?.message || 'Something went wrong during registration');
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="card-title text-center mb-4">Sign Up - Job Seeker</h2>
            <form className="mt-3" onSubmit={handleSubmit}>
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
                <label className="form-label mt-3" htmlFor="file">Resume Upload</label>
                <input
                  id="file"
                  type="file"
                  name="file"
                  className="form-control"
                  accept=".pdf,.doc,.docx,.ppt"
                  onChange={handleFileChange}
                  aria-label="Resume File"
                />
                {FormError.file && <div className="error-text">{FormError.file}</div>}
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
                <Link to="/login" state={{ userType: 'jobseeker' }}>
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

export default SignUpJobSeeker;