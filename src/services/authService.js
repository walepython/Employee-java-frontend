import API from './api';

const authService = {
  register: async (userData) => {
    try {
      // Ensure role is uppercase
      const data = {
        ...userData,
        role: userData.role?.toUpperCase() || 'USER'
      };
      const response = await API.post('/user/register', data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  login: async (credentials) => {
    try {
      console.log('🟢 Logging in:', credentials.userName);
      const response = await API.post('/user/login', credentials);
      console.log('🟢 Login response:', response.data);
      
      if (response.data) {
        // Store user data with credentials for Basic Auth
        const userData = {
          ...response.data,
          userName: credentials.userName,
          password: credentials.password,
          // Ensure role is uppercase for consistent checking
          role: response.data.role?.toUpperCase() || 'USER'
        };
        localStorage.setItem('user', JSON.stringify(userData));
        console.log('🟢 User data stored:', userData);
      }
      return response.data;
    } catch (error) {
      console.error('🔴 Login error:', error);
      throw error.response?.data || error.message;
    }
  },

  logout: () => {
    localStorage.removeItem('user');
    
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (e) {
        return null;
      }
    }
    return null;
  },

  isAuthenticated: () => {
    return localStorage.getItem('user') !== null;
  },

  hasRole: (role) => {
    const user = authService.getCurrentUser();
    if (!user) return false;
    // Case-insensitive role check
    return user.role?.toUpperCase() === role.toUpperCase();
  },

  isAdmin: () => {
    return authService.hasRole('ADMIN');
  },

  isUser: () => {
    return authService.hasRole('USER');
  },
};

export default authService;