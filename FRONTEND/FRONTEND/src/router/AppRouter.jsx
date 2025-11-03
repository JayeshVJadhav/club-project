import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import Spinner from '../components/Spinner';

// Lazy load pages for better performance
const Home = lazy(() => import('../pages/Home'));
const Login = lazy(() => import('../pages/Auth/Login'));
const RegisterClub = lazy(() => import('../pages/Auth/RegisterClub'));
const RegisterStudent = lazy(() => import('../pages/Auth/RegisterStudent'));

const ClubDashboard = lazy(() => import('../pages/Dashboard/ClubDashboard'));
const StudentDashboard = lazy(() => import('../pages/Dashboard/StudentDashboard'));

const AllEvents = lazy(() => import('../pages/Events/AllEvents'));
const AddEvent = lazy(() => import('../pages/Events/AddEvent'));
const EventDetails = lazy(() => import('../pages/Events/EventDetails'));

const ClubProfile = lazy(() => import('../pages/Profile/ClubProfile'));
const StudentProfile = lazy(() => import('../pages/Profile/StudentProfile'));

const AppRouter = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register/club" element={<RegisterClub />} />
        <Route path="/register/student" element={<RegisterStudent />} />

        {/* Event Routes (Public / Optional) */}
        <Route path="/events" element={<AllEvents />} />
        <Route path="/events/:id" element={<EventDetails />} />

        {/* Club Protected Routes */}
        <Route 
          path="/dashboard/club" 
          element={
            <ProtectedRoute role="club">
              <ClubDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/events/add" 
          element={
            <ProtectedRoute role="club">
              <AddEvent />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile/club" 
          element={
            <ProtectedRoute role="club">
              <ClubProfile />
            </ProtectedRoute>
          } 
        />

        {/* Student Protected Routes */}
        <Route 
          path="/dashboard/student" 
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile/student" 
          element={
            <ProtectedRoute role="student">
              <StudentProfile />
            </ProtectedRoute>
          } 
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
