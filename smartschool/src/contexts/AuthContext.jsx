import React, { createContext, useContext, useEffect, useState } from 'react';
import { getCurrentUser, login as loginSvc, logout as logoutSvc, signUp as signUpSvc, isAdmin as isAdminSvc } from '../services/auth.js';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getCurrentUser());
    setLoading(false);
  }, []);

  function login(credentials) {
    const u = loginSvc(credentials);
    setUser(u);
    return u;
  }

  function signUp(data) {
    const u = signUpSvc(data);
    setUser(u);
    return u;
  }

  function logout() {
    logoutSvc();
    setUser(null);
  }

  const value = { user, login, signUp, logout, loading, isAuthenticated: !!user, isAdmin: isAdminSvc(user) };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
