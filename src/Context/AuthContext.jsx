import React, { createContext, useState, useContext, useEffect } from 'react';

axios.defaults.baseURL = 'http://localhost:8080/api'; 



import axios from 'axios';

const AuthContext = createContext(null);

const API_URL = 'http://localhost:8080/api'; 
// Axios qlobal konfigurasiya
axios.defaults.baseURL = API_URL;
axios.defaults.withCredentials = true;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Lokal yaddaşdan token və istifadəçi məlumatını yüklə
    const storedToken = localStorage.getItem('accessToken');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
    }
    setLoading(false);
  }, []);

  // Login funksiyası — token və istifadəçi məlumatlarını yaddaşa yazır
  const login = (accessToken, refreshToken, userData) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(userData));

    setToken(accessToken);
    setUser(userData);
    axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
  };

  // Logout funksiyası — yaddaşı təmizləyir
  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');

    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  // İstifadəçinin admin olub-olmadığını yoxlayan funksiya
  const isAdmin = () => user?.role === 'ADMIN';

  // İstifadəçinin autentifikasiya olunub-olmadığını yoxlayan funksiya
  const isAuthenticated = () => !!token;

  const value = {
    user,
    token,
    login,
    logout,
    isAdmin,
    isAuthenticated,
    loading,
    API_URL,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// İstifadə üçün hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// İstifadə üçün axios instance da ixrac olunur
export { axios };
