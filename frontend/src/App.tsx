// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import LandingPage from './components/LandingPage';
// import Login from './components/Login';
// import SignUpJobSeeker from './components/SignUpJobSeeker';
// import SignUpEmployer from './components/SignUpEmployer';
// import JobSeekerDashboard from './components/JobSeekerDashboard';
// import EmployerDashboard from './components/EmployerDashboard';
// import PersonalityTest from './components/PersonalityTest';
// import JobList from './components/JobList';
// import JobDetails from './components/JobDetails';
// import MyApplications from './components/MyApplications';
// import CreateJob from './components/CreateJob';
// import ViewApplicants from './components/ViewApplicants';
// import Messages from './components/Messages';
// import ProfileView from './components/ProfileView';

// function App() {
//   return (
//     <Router>
//       <div className="App">
//         <Routes>
//           <Route path="/" element={<LandingPage />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup/jobseeker" element={<SignUpJobSeeker />} />
//           <Route path="/signup/employer" element={<SignUpEmployer />} />
//           <Route path="/jobseeker/dashboard" element={<JobSeekerDashboard />} />
//           <Route path="/employer/dashboard" element={<EmployerDashboard />} />
//           <Route path="/personality-test" element={<PersonalityTest />} />
//           <Route path="/jobs" element={<JobList />} />
//           <Route path="/jobs/:id" element={<JobDetails />} />
//           <Route path="/my-applications" element={<MyApplications />} />
//           <Route path="/create-job" element={<CreateJob />} />
//           <Route path="/applicants/:jobId?" element={<ViewApplicants />} />
//           <Route path="/messages" element={<Messages />} />
//           <Route path="/profile" element={<ProfileView />} />
//           <Route path="*" element={<Navigate to="/" />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;



import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './components/HomePage';
import Login from './components/Login';
import SignUpJobSeeker from './components/SignUpJobSeeker';
import SignUpEmployer from './components/SignUpEmployer';
import JobSeekerDashboard from './components/JobSeekerDashboard';
import EmployerDashboard from './components/EmployerDashboard';
import PersonalityTest from './components/PersonalityTest';
import JobList from './components/JobList';
import JobDetails from './components/JobDetails';
import MyApplications from './components/MyApplications';
import CreateJob from './components/CreateJob';
import ViewApplicants from './components/ViewApplicants';
import Messages from './components/Messages';
import ProfileView from './components/ProfileView';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup/jobseeker" element={<SignUpJobSeeker />} />
          <Route path="/signup/employer" element={<SignUpEmployer />} />
          <Route path="/jobseeker/dashboard" element={<JobSeekerDashboard />} />
          <Route path="/employer/dashboard" element={<EmployerDashboard />} />
          <Route path="/personality-test" element={<PersonalityTest />} />
          <Route path="/jobs" element={<JobList />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/my-applications" element={<MyApplications />} />
          <Route path="/create-job" element={<CreateJob />} />
          <Route path="/applicants/:jobId?" element={<ViewApplicants />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/profile" element={<ProfileView />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;