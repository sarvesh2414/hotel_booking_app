import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiRequest } from '../lib/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

const SESSION_KEY = 'luxe_session';

const persistSession = (sessionUser) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  return sessionUser;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      const stored = localStorage.getItem(SESSION_KEY);
      if (!stored) {
        if (mounted) {
          setLoading(false);
        }
        return;
      }

      try {
        const parsed = JSON.parse(stored);
        if (mounted) {
          setUser(parsed);
        }

        if (parsed?.id) {
          const freshProfile = await apiRequest(`/users/${parsed.id}`);
          if (mounted) {
            setUser(freshProfile);
            persistSession(freshProfile);
          }
        }
      } catch {
        localStorage.removeItem(SESSION_KEY);
        if (mounted) {
          setUser(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initialize();

    return () => {
      mounted = false;
    };
  }, []);

  const signup = async ({ name, email, password, phone }) => {
    const session = await apiRequest('/users/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, phone }),
    });
    setUser(session);
    return persistSession(session);
  };

  const login = async ({ email, password }) => {
    const session = await apiRequest('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setUser(session);
    return persistSession(session);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const updateProfile = async (updates) => {
    if (!user?.id) {
      throw new Error('You must be signed in to update your profile.');
    }
    const updated = await apiRequest(`/users/${user.id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    setUser(updated);
    return persistSession(updated);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
