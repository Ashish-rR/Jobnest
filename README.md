# Jobnest - MERN Stack Job Portal

Jobnest is a full-stack web application built with the MERN stack (MongoDB, Express.js, React with TypeScript, Node.js) that connects job seekers with employers based on skills, preferences, and cultural fit.

## Features

### Job Seeker Features
- User registration and authentication
- Mandatory personality assessment test
- Browse and search job openings
- Apply for jobs with cover letter
- View application status
- Real-time messaging with employers
- Profile management with skills and preferences

### Employer Features
- Company registration and authentication
- Post job openings
- View and manage applicants
- Update application status (pending, reviewed, accepted, rejected)
- Real-time messaging with job seekers
- Company profile management

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- Multer for file uploads
- Socket.io for real-time messaging
- express-validator for validation

### Frontend
- React.js with TypeScript
- React Router for navigation
- Axios for API calls
- Bootstrap 5 for styling
- Socket.io-client for real-time features

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend folder:
```bash
cd backend