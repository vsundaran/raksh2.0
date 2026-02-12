import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

// Pages - to be implemented
const Placeholder = ({ name }) => <div className="p-8"><h1>{name} Page coming soon...</h1></div>;

// Lazy imports for real pages later
import Dashboard from '../pages/Dashboard';
import ReportMissing from '../pages/ReportMissing';
import Database from '../pages/Database';
import CaseDetail from '../pages/CaseDetail';
import ScanAndMatch from '../pages/Scan';
import ReportSighting from '../pages/ReportSighting';
import Alerts from '../pages/Alerts';
import Analytics from '../pages/Analytics';
import Admin from '../pages/Admin';
import Privacy from '../pages/Privacy';

import Landing from '../pages/Landing';
import { useRaksha } from '../hooks/useRaksha';
import ErrorBoundary from '../components/ErrorBoundary';
import { NotFound } from '../components/ErrorStates';
const RoleGuard = ({ children, allowedRoles }) => {
  const { userRole, loading } = useRaksha();
  
  if (loading) return null;
  if (!userRole) return <Navigate to="/" replace />;
  if (allowedRoles && !allowedRoles.includes(userRole)) return <Navigate to="/dashboard" replace />;
  
  return children;
};

const RootRedirect = () => {
  const { userRole, loading } = useRaksha();
  
  if (loading) return null;
  
  // If we have a role, go to dashboard
  if (userRole) {
    return <Navigate to="/dashboard" replace />;
  }
  
  // Otherwise show landing
  return <Landing />;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootRedirect />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: '/',
    element: (
      <RoleGuard>
        <MainLayout />
      </RoleGuard>
    ),
    errorElement: <ErrorBoundary />,
    children: [
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'report', element: <ReportMissing /> },
      { path: 'database', element: <Database /> },
      { path: 'case/:id', element: <CaseDetail /> },
      { path: 'scan', element: <ScanAndMatch /> },
      { path: 'sighting', element: <ReportSighting /> },
      { 
        path: 'alerts', 
        element: (
          <RoleGuard allowedRoles={['officer']}>
            <Alerts />
          </RoleGuard>
        ) 
      },
      { 
        path: 'analytics', 
        element: (
          <RoleGuard allowedRoles={['officer']}>
            <Analytics />
          </RoleGuard>
        ) 
      },
      { 
        path: 'admin', 
        element: (
          <RoleGuard allowedRoles={['officer']}>
            <Admin />
          </RoleGuard>
        ) 
      },
      { path: 'privacy', element: <Privacy /> },
      { path: '*', element: <NotFound /> },
    ]
  }
]);
