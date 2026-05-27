'use client';

import React, { createContext, useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Load user profile on startup if JWT exists
  useEffect(() => {
    const bootstrapAuth = async () => {
      let token = null;
      try {
        token = localStorage.getItem('token');
      } catch (e) {
        console.warn('localStorage read failed:', e);
      }
      if (token) {
        try {
          const res = await apiFetch('/auth/me');
          if (res.success) {
            setUser({
              id: res._id,
              username: res.username,
              email: res.email,
              role: res.role,
              profile: res.profile,
            });
          } else {
            try {
              localStorage.removeItem('token');
            } catch (e) { }
          }
        } catch (err) {
          console.error('Failed to restore auth session:', err);
          try {
            localStorage.removeItem('token');
          } catch (e) { }
        }
      }
      setLoading(false);
    };

    bootstrapAuth();
  }, []);

  // Login handler
  const login = async (email, password) => {
    try {
      const res = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      if (res.success) {
        try {
          localStorage.setItem('token', res.token);
        } catch (e) {
          console.warn('localStorage write failed:', e);
        }
        const loggedUser = {
          id: res._id,
          username: res.username,
          email: res.email,
          role: res.role,
          profile: res.profile,
        };
        setUser(loggedUser);
        // Return full res so the login page can redirect based on actual role
        return { success: true, role: res.role };
      } else {
        return { success: false, message: res.message || 'Login failed' };
      }
    } catch (err) {
      return { success: false, message: err.message || 'Internal connection error' };
    }
  };

  // Register handler (Admin)
  const register = async (username, email, password, role) => {
    try {
      const res = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ username, email, password, role }),
      });
      return res;
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  // Logout handler
  const logout = () => {
    try {
      localStorage.removeItem('token');
    } catch (e) {
      console.warn('localStorage remove failed:', e);
    }
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
