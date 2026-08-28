import API from './api';

const departmentService = {
  getAllDepartments: async () => {
    try {
      console.log('🟢 Fetching all departments...');
      const response = await API.get('/api/departments');
      return response.data;
    } catch (error) {
      console.error('🔴 Error fetching departments:', error);
      throw error.response?.data || error.message;
    }
  },

  getDepartmentById: async (id) => {
    try {
      console.log('🟢 Fetching department:', id);
      const response = await API.get(`/api/getdepartment/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createDepartment: async (departmentData) => {
    try {
      console.log('🟢 Creating department...');
      const response = await API.post('/api/newdepartment', departmentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateDepartment: async (id, departmentData) => {
    try {
      console.log('🟢 Updating department:', id);
      const response = await API.post(`/api/updatedepartment/${id}`, departmentData);
      return response.data;
    } catch (error) {
      console.error('🔴 Error updating department:', error);
      throw error.response?.data || error.message;
    }
  },

  deleteDepartment: async (id) => {
    try {
      console.log('🟢 Deleting department:', id);
      const response = await API.delete(`/api/deletedepartment/${id}`);
      return response.data;
    } catch (error) {
      console.error('🔴 Error deleting department:', error);
      throw error.response?.data || error.message;
    }
  },
};

export default departmentService;
