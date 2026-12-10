import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import PostJob from './pages/PostJob';
import JobDetail from './pages/JobDetail';
import Navbar from './components/Navbar';
import Profile from './pages/Profile';
import MyApplications from './pages/MyApplications';
import EditJob from './pages/EditJob';
import ApplicantsList from './pages/ApplicantsList';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/my-applications" element={<MyApplications />} />
        {/* YAHAN FIX KIYA - JobList ki jagah Home */}
        <Route path="/jobs" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/jobs/:id/edit" element={<EditJob />} />
        <Route path="/jobs/:id/applicants" element={<ApplicantsList />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;