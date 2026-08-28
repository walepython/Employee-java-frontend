import API from './api';

const employeeService = {
  getAllEmployees: async () => {
    try {
      console.log('🟢 Fetching all employees...');
      const response = await API.get('/api/allemployees');
      return response.data;
    } catch (error) {
      console.error('🔴 Error fetching employees:', error);
      throw error.response?.data || error.message;
    }
  },

  getEmployeeById: async (id) => {
    try {
      console.log('🟢 Fetching employee:', id);
      const response = await API.get(`/api/employee/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createEmployee: async (employeeData) => {
    try {
      console.log('🟢 Creating employee...');
      const response = await API.post('/api/newemployee', employeeData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateEmployee: async (id, employeeData) => {
    try {
      console.log('🟢 Updating employee:', id);
      const response = await API.post(`/api/updateemployee/${id}`, employeeData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getEmployeesByDepartment: async (departmentId) => {
    try {
      console.log('🟢 Fetching employees for department:', departmentId);
      const response = await API.get(`/api/employees/${departmentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteEmployee: async (id) => {
    try {
      console.log('🟢 Deleting employee:', id);
      const response = await API.delete(`/api/deleteemployee/${id}`);
      return response.data;
    } catch (error) {
      console.error('🔴 Error deleting employee:', error);
      throw error.response?.data || error.message;
    }
  },
};

export default employeeService;
