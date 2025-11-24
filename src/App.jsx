import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
import Course from './pages/Course';
import BlogDetail from './pages/BlogDetail';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { BrowserRouter as Router,  useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import AdminLogin from './pages/Admin/Login';
import ProtectedRoute from './pages/Admin/ProtectedRoute';
import BlogManager from './pages/Admin/Blog';
import CourseManager from './pages/Admin/CourseManager';


const AppContent = ({ isAdminLoggedIn, setIsAdminLoggedIn }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleLoginClick = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  const handleSignupClick = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  return (
    <>
      <ScrollToTop />
      {!isAdminRoute && <Navbar onLoginClick={handleLoginClick} />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/Courses" element={<Course />} />
        <Route path="/BlogDetail" element={<BlogDetail />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin setIsAdminLoggedIn={setIsAdminLoggedIn} />} />
        <Route
          path="/admin/blog"
          element={
            <ProtectedRoute isLoggedIn={isAdminLoggedIn}>
              <BlogManager setIsAdminLoggedIn={setIsAdminLoggedIn} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/course"
          element={
            <ProtectedRoute isLoggedIn={isAdminLoggedIn}>
              <CourseManager setIsAdminLoggedIn={setIsAdminLoggedIn} />
            </ProtectedRoute>
          }
        />
      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  )
}

const App = () => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(!!localStorage.getItem('adminToken'));

  return (
    <Router>
      <AppContent isAdminLoggedIn={isAdminLoggedIn} setIsAdminLoggedIn={setIsAdminLoggedIn} />
    </Router>
  )
}

export default App;