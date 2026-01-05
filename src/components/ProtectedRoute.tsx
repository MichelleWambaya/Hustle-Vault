import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute component that checks for authentication.
 * For Vercel testing: Set VITE_DISABLE_AUTH=true in environment variables
 * to bypass auth checks and allow direct access to dashboard.
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  // Allow bypassing auth for Vercel testing/demo mode
  const disableAuth = import.meta.env.VITE_DISABLE_AUTH === 'true';
  
  if (disableAuth) {
    return <>{children}</>;
  }

  // Check if user is authenticated (simple localStorage check)
  const isAuthenticated = localStorage.getItem('hustle-vault-auth') === 'true';

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

