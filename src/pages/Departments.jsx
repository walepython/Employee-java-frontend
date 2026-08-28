import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPlus, FaEdit, FaTrash, FaEye, FaUsers, FaBuilding } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from "../hooks/useAuth";
import Swal from 'sweetalert2';
import departmentService from '../services/departmentService';
import employeeService from '../services/employeeService';

const Departments = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // grid or table

  useEffect(() => {
    // Check if user is authenticated before fetching
    if (!isAuthenticated) {
      console.log('🔴 Not authenticated, redirecting to login');
      navigate('/login');
      return;
    }
    fetchData();
  }, [isAuthenticated]);

  const fetchData = async () => {
    try {
      setLoading(true);
      console.log('🟢 Fetching departments and employees...');
      
      const [depts, emps] = await Promise.all([
        departmentService.getAllDepartments(),
        employeeService.getAllEmployees(),
      ]);
      
      console.log('🟢 Data fetched successfully:', { depts, emps });
      setDepartments(depts || []);
      setEmployees(emps || []);
    } catch (error) {
      console.error('🔴 Error fetching data:', error);
      
      // Check if it's an auth error
      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error('Session expired. Please login again.');
        // Clear localStorage and redirect to login
        localStorage.removeItem('user');
        navigate('/login');
      } else {
        toast.error('Failed to load departments');
      }
    } finally {
      setLoading(false);
    }
  };

  const getEmployeeCount = (deptId) => {
    return employees.filter(emp => emp.departId === deptId).length;
  };

  const handleDeleteDepartment = (id, name) => {
    Swal.fire({
      title: 'Delete Department?',
      text: `Are you sure you want to delete "${name}"? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await departmentService.deleteDepartment(id);
          toast.success('Department deleted successfully');
          fetchData();
        } catch (error) {
          console.error('🔴 Error deleting department:', error);
          toast.error('Failed to delete department');
        }
      }
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Departments</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Manage your organization's departments
          </p>
        </div>
        <button
          onClick={() => navigate('/add-department')}
          className="btn-primary flex items-center space-x-2"
        >
          <FaPlus className="w-4 h-4" />
          <span>Add Department</span>
        </button>
      </div>

      {/* View Toggle */}
      <div className="flex justify-end space-x-2">
        <button
          onClick={() => setViewMode('grid')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            viewMode === 'grid'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 dark:bg-secondary-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-secondary-600'
          }`}
        >
          Grid
        </button>
        <button
          onClick={() => setViewMode('table')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            viewMode === 'table'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 dark:bg-secondary-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-secondary-600'
          }`}
        >
          Table
        </button>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                    <FaBuilding className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {dept.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {dept.headOfDepartment || 'No Head'}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => navigate(`/department/${dept.id}`)}
                    className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <FaEye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteDepartment(dept.id, dept.name)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <FaTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-secondary-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FaUsers className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {getEmployeeCount(dept.id)} Employees
                    </span>
                  </div>
                  <button
                    onClick={() => navigate(`/department/${dept.id}`)}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    View All →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-secondary-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Head
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Staff Count
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-secondary-700">
                {departments.map((dept) => (
                  <tr key={dept.id} className="hover:bg-gray-50 dark:hover:bg-secondary-700/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                          <FaBuilding className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {dept.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {dept.headOfDepartment || 'Not Assigned'}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400">
                        {getEmployeeCount(dept.id)} staff
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => navigate(`/department/${dept.id}`)}
                          className="text-primary-600 hover:text-primary-700 transition-colors"
                        >
                          <FaEye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteDepartment(dept.id, dept.name)}
                          className="text-red-600 hover:text-red-700 transition-colors"
                        >
                          <FaTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Departments;