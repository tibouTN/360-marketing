import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/layout/layout";
import Dashboard from "./pages/dashbord";
import Calendar from "./pages/calendar";
import Database from "./pages/database";
import Clients from "./pages/clients";
import Stats from "./pages/stats";

// Protected Route Component
const ProtectedRoute = ({ children, requiredPermission }) => {
  const { canAccessPage } = useAuth();
  
  if (!canAccessPage(requiredPermission)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

export default function App() {
  const { canAccessPage } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        
        <Route 
          path="/calendar" 
          element={
            <ProtectedRoute requiredPermission="calendar">
              <Calendar />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/database" 
          element={
            <ProtectedRoute requiredPermission="database">
              <Database />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/clients" 
          element={
            <ProtectedRoute requiredPermission="clients">
              <Clients />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/stats" 
          element={
            <ProtectedRoute requiredPermission="stats">
              <Stats />
            </ProtectedRoute>
          } 
        />
        
        {/* Catch all route - redirect to home if page doesn't exist or user doesn't have permission */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
