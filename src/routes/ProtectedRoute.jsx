import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, user, loading } = useAuth();

  console.log('🟢 ProtectedRoute - isAuthenticated:', isAuthenticated);
  console.log('🟢 ProtectedRoute - user:', user);
  console.log('🟢 ProtectedRoute - loading:', loading);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    console.log('🔴 ProtectedRoute - Not authenticated, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  // Check role requirement
  if (requiredRole) {
    const hasRequiredRole = user?.role?.toUpperCase() === requiredRole.toUpperCase();
    console.log('🟢 ProtectedRoute - Required role:', requiredRole, 'Has role?', hasRequiredRole);
    if (!hasRequiredRole) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;