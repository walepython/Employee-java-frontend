import React, { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    console.log('🔵 AuthProvider - Current user:', currentUser);
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      console.log('🔵 Login attempt:', credentials.userName);
      const userData = await authService.login(credentials);
      console.log('🔵 Login successful, user data:', userData);
      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
      console.error('🔴 Login failed:', error);
      return { success: false, error };
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const register = async (userData) => {
    try {
      const newUser = await authService.register(userData);
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error };
    }
  };

  const value = {
    user,
    setUser,
    loading,
    login,
    logout,
    register,
    isAuthenticated: !!user,
    isAdmin: user?.role?.toUpperCase() === 'ADMIN' || user?.role?.toUpperCase().includes('ADMIN'),
    isUser: user?.role?.toUpperCase() === 'USER' || user?.role?.toUpperCase().includes('USER'),
  };

  return (
    <AuthContext.Provider value={value}>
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

export default AuthContext;