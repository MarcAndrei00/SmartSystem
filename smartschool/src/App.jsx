import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import UsersManagement from './pages/UsersManagement.jsx';
import StudentsManagement from './pages/StudentsManagement.jsx';
import TeachersManagement from './pages/TeachersManagement.jsx';
import SubjectsManagement from './pages/SubjectsManagement.jsx';
import ClassesManagement from './pages/ClassesManagement.jsx';
import Finance from './pages/Finance.jsx';
import Attendance from './pages/Attendance.jsx';
import Grading from './pages/Grading.jsx';
import Announcements from './pages/Announcements.jsx';
import Reports from './pages/Reports.jsx';
import Settings from './pages/Settings.jsx';
import Feedback from './pages/Feedback.jsx';
import Security from './pages/Security.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard/*" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>} >
              <Route index element={<Dashboard />} />
              <Route path="users" element={<AdminRoute><UsersManagement /></AdminRoute>} />
              <Route path="students" element={<AdminRoute><StudentsManagement /></AdminRoute>} />
              <Route path="teachers" element={<AdminRoute><TeachersManagement /></AdminRoute>} />
              <Route path="subjects" element={<AdminRoute><SubjectsManagement /></AdminRoute>} />
              <Route path="classes" element={<AdminRoute><ClassesManagement /></AdminRoute>} />
              <Route path="finance" element={<AdminRoute><Finance /></AdminRoute>} />
              <Route path="attendance" element={<AdminRoute><Attendance /></AdminRoute>} />
              <Route path="grading" element={<AdminRoute><Grading /></AdminRoute>} />
              <Route path="announcements" element={<AdminRoute><Announcements /></AdminRoute>} />
              <Route path="reports" element={<AdminRoute><Reports /></AdminRoute>} />
              <Route path="settings" element={<AdminRoute><Settings /></AdminRoute>} />
              <Route path="feedback" element={<AdminRoute><Feedback /></AdminRoute>} />
              <Route path="security" element={<AdminRoute><Security /></AdminRoute>} />
            </Route>
          </Route>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
