import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';

function GuestRoutes() {
    const {user, loading} = useAuth();

     if (loading) {
    return <div className="p-4 text-gray-600">Loading...</div>;
  }

   if (user) {
    return <Navigate to="/dashboard" replace />;
  }

    return <Outlet />;
}

export default GuestRoutes