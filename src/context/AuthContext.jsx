import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState({
    id: 1,
    name: "John Doe",
    email: "john@unitech.com",
    role: "manager", // Default role: "manager", "responsable_commerciale", "comercial"
    avatar: "JD"
  });

  const roles = {
    manager: {
      name: "Manager",
      permissions: ["home", "database", "calendar"],
      description: "Full access to all features including calendar management"
    },
    responsable_commerciale: {
      name: "Responsable Commerciale",
      permissions: ["home", "stats", "database", "database_add"],
      description: "Can view home, stats, database, and add new clients"
    },
    comercial: {
      name: "Comercial",
      permissions: ["home", "stats", "database_view"],
      description: "Can view home, stats, and database"
    }
  };

  const hasPermission = (permission) => {
    const userRole = roles[currentUser.role];
    return userRole?.permissions.includes(permission) || false;
  };

  const canAccessPage = (page) => {
    const pagePermissions = {
      home: ["home"],
      database: ["database"],
      calendar: ["calendar"],
      stats: ["stats"],
      clients: ["database_view", "database"],
      expenses: ["home"] // Assuming expenses is part of home access
    };

    const requiredPermissions = pagePermissions[page] || [];
    return requiredPermissions.some(permission => hasPermission(permission));
  };

  const switchRole = (newRole) => {
    if (roles[newRole]) {
      setCurrentUser(prev => ({
        ...prev,
        role: newRole
      }));
    }
  };

  const value = {
    currentUser,
    roles,
    hasPermission,
    canAccessPage,
    switchRole
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 