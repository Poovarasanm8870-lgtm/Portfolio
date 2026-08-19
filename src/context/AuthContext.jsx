import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

// Environment variables (stored safely in .env, hidden from GitHub)
export const ADMIN_CONFIG = {
  email: import.meta.env.VITE_ADMIN_EMAIL || 'poovarasanm8870@gmail.com',
  password: import.meta.env.VITE_ADMIN_PASSWORD || 'poovarasan123'
};

const AuthContext = createContext();

const LOCAL_SESSION_KEY = 'portfolio_admin_session_v1';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      if (isSupabaseConfigured()) {
        try {
          const { data: { session: currentSession } } = await supabase.auth.getSession();
          if (mounted && currentSession) {
            setSession(currentSession);
            setUser(currentSession.user);
          }
        } catch (err) {
          console.warn('Supabase auth session check failed:', err);
        }
      }

      // Check local session fallback
      if (!session) {
        const localSess = localStorage.getItem(LOCAL_SESSION_KEY);
        if (localSess && mounted) {
          try {
            const parsed = JSON.parse(localSess);
            setUser(parsed.user);
            setSession(parsed);
          } catch (e) {
            localStorage.removeItem(LOCAL_SESSION_KEY);
          }
        }
      }

      if (mounted) setLoading(false);
    }

    initAuth();

    let authListener;
    if (isSupabaseConfigured()) {
      const { data } = supabase.auth.onAuthStateChange((_event, currentSession) => {
        if (mounted) {
          setSession(currentSession);
          setUser(currentSession ? currentSession.user : null);
        }
      });
      authListener = data.subscription;
    }

    return () => {
      mounted = false;
      if (authListener) authListener.unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    let error = null;

    if (isSupabaseConfigured()) {
      try {
        const { data, error: sbError } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (!sbError && data.user) {
          setUser(data.user);
          setSession(data.session);
          return { success: true, user: data.user };
        }
        error = sbError?.message || 'Invalid credentials';
      } catch (err) {
        error = err.message;
      }
    }

    // Check custom ADMIN_CONFIG or fallback email
    if (
      email.toLowerCase().trim() === ADMIN_CONFIG.email.toLowerCase().trim()
    ) {
      if (password === ADMIN_CONFIG.password) {
        const mockUser = {
          id: 'admin-local-1',
          email: email,
          role: 'admin',
          user_metadata: { name: 'Poovarasan M (Admin)' }
        };
        const mockSession = { user: mockUser, token: 'local-admin-token-' + Date.now() };
        setUser(mockUser);
        setSession(mockSession);
        localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(mockSession));
        return { success: true, user: mockUser };
      } else {
        error = 'Invalid password. Please enter your correct admin password.';
      }
    } else {
      error = error || 'Invalid admin email address.';
    }

    return { success: false, error };
  };

  const logout = async () => {
    if (isSupabaseConfigured()) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.warn('Supabase signout warning:', e);
      }
    }
    localStorage.removeItem(LOCAL_SESSION_KEY);
    setUser(null);
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
