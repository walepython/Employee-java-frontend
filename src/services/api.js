import axios from 'axios';

// Create axios instance with base URL
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - adds Basic Auth header
API.interceptors.request.use(
  (config) => {
    const userStr = localStorage.getItem('user');
    console.log('🔵 Interceptor - User from localStorage:', userStr);
    
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        console.log('🔵 Interceptor - Parsed user:', user);
        
        if (user.userName && user.password) {
          // ✅ Use the exact same method that worked in the console
          const credentials = btoa(`${user.userName}:${user.password}`);
          config.headers.Authorization = `Basic ${credentials}`;
          console.log('🔵 Interceptor - Authorization header set:', config.headers.Authorization);
        } else {
          console.warn('🔵 Interceptor - No username/password found');
        }
      } catch (e) {
        console.error('🔵 Interceptor - Error parsing user data:', e);
      }
    } else {
      console.warn('🔵 Interceptor - No user found in localStorage');
    }
    
    // ✅ Log the full headers for debugging
    console.log('🔵 Interceptor - Final headers:', config.headers);
    console.log('🔵 Interceptor - Full config:', {
      url: config.url,
      method: config.method,
      headers: config.headers,
      baseURL: config.baseURL
    });
    
    return config;
  },
  (error) => {
    console.error('🔴 Interceptor - Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - handles auth errors
API.interceptors.response.use(
  (response) => {
    console.log('🟢 Response success:', response.config.url, response.status);
    return response;
  },
  (error) => {
    const status = error.response?.status;
    console.error('🔴 Response error:', error.config?.url, status, error.message);

    if (status === 401) {
      // Unauthorized: credentials invalid or expired
      localStorage.removeItem('user');
      window.location.href = '/login';
    } else if (status === 403) {
      // Forbidden: user lacks required role
      alert('Access denied: insufficient permissions');
      // Optionally, redirect to a safe page instead of leaving them stuck
      // window.location.href = '/';
    }

    return Promise.reject(error);
  }
);


export default API;