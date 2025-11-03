import React, { ChangeEvent, FormEvent, useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import api from '../utils/api';

interface FormData {
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const userType = (location.state as any)?.userType || 'jobseeker';

  const [FormData, setFormData] = useState<FormData>({
    email: '',
    password: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await api.post('/auth/login', {
        email: FormData.email,
        password: FormData.password,
        userType: userType
      });

      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        
        alert('Login successful!');
        
        if (userType === 'jobseeker') {
          // Check if assessment is completed
          if (!res.data.user.assessmentCompleted) {
            navigate('/personality-test');
          } else {
            navigate('/jobseeker/dashboard');
          }
        } else {
          navigate('/employer/dashboard');
        }
      }
    } catch (err: any) {
      console.log('Login error:', err);
      setErrorMsg(err.response?.data?.message || 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow p-4">
            <h2 className="card-title text-center mb-4">
              Login as {userType === 'jobseeker' ? 'Job Seeker' : 'Employer'}
            </h2>
            
            {errorMsg && (
              <div className="alert alert-danger" role="alert">
                {errorMsg}
              </div>
            )}

            <form className="mt-3" onSubmit={handleSubmit}>
              <div className="form-group mt-3">
                <label htmlFor="email">Enter Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  value={FormData.email}
                  onChange={handleChange}
                  required
                  aria-label="Email Address"
                />
              </div>
              
              <div className="form-group mt-3">
                <label htmlFor="password">Enter Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-control"
                  value={FormData.password}
                  onChange={handleChange}
                  required
                  aria-label="Password"
                />
              </div>

              <div className="text-center mt-4">
                <button 
                  className="btn btn-primary w-100" 
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Submit'}
                </button>
              </div>
            </form>

            <div className="text-center mt-3">
              <p>
                Don't have an account?{' '}
                <Link to={`/signup/${userType}`}>
                  Sign up here
                </Link>
              </p>
            </div>

            <div className="text-center mt-2">
              <Link to="/">Back to Home</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;