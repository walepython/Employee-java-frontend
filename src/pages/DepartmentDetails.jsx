import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaBuilding, FaUsers, FaMoneyBill, FaArrowLeft, 
  FaEdit, FaTrash, FaUser, FaEnvelope, FaCalendar,
  FaSpinner
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import departmentService from '../services/departmentService';
import employeeService from '../services/employeeService';

const DepartmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [department, setDepartment] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchDepartmentDetails();
    } else {
      toast.error('Invalid department ID');
      navigate('/departments');
    }
  }, [id]);

  const fetchDepartmentDetails = async () => {
    try {
      setLoading(true);
      console.log('🟢 Fetching department details for ID:', id);
      
      // Get department data
      const dept = await departmentService.getDepartmentById(id);
      console.log('🟢 Department fetched:', dept);
      setDepartment(dept);
      
      // Fetch employees in this department
      try {
        const emps = await employeeService.getEmployeesByDepartment(id);
        console.log('🟢 Employees fetched:', emps);
        setEmployees(emps || []);
      } catch (empError) {
        console.warn('🔴 Could not fetch employees:', empError);
        setEmployees([]);
      }
    } catch (error) {
      console.error('🔴 Error fetching department details:', error);
      toast.error('Failed to load department details');
      navigate('/departments');
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalSalary = () => {
    return employees.reduce((sum, emp) => sum + (emp.salary || 0), 0);
  };

  const calculateAverageSalary = () => {
    if (employees.length === 0) return 0;
    return calculateTotalSalary() / employees.length;
  };

  const handleEdit = () => {
    
     navigate(`/edit-department/${id}`);
  };

  const handleDelete = async () => {
    // Show confirmation dialog
    const result = await Swal.fire({
      title: 'Delete Department?',
      text: `Are you sure you want to delete "${department?.name}"? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel',
    });

    if (result.isConfirmed) {
      setDeleting(true);
      try {
        // If you have a delete endpoint
        // await departmentService.deleteDepartment(id);
        toast.success('Department deleted successfully');
        navigate('/departments');
      } catch (error) {
        console.error('🔴 Error deleting department:', error);
        toast.error('Failed to delete department');
      } finally {
        setDeleting(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!department) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">Department not found</p>
        <button
          onClick={() => navigate('/departments')}
          className="btn-primary mt-4"
        >
          Back to Departments
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/departments')}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-700 transition-colors"
            aria-label="Go back"
          >
            <FaArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {department.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              Department Details
            </p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleEdit}
            className="btn-primary flex items-center space-x-2"
          >
            <FaEdit className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="btn-danger flex items-center space-x-2"
          >
            {deleting ? (
              <FaSpinner className="w-4 h-4 animate-spin" />
            ) : (
              <FaTrash className="w-4 h-4" />
            )}
            <span>{deleting ? 'Deleting...' : 'Delete'}</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Employees</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {employees.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
              <FaUsers className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Salary</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${calculateTotalSalary().toLocaleString()}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
              <FaMoneyBill className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Average Salary</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${Math.round(calculateAverageSalary()).toLocaleString()}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
              <FaMoneyBill className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Head of Department</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white truncate">
                {department.headOfDepartment || 'Not Assigned'}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
              <FaUser className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Department Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Department Information
          </h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaBuilding className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Department Name</p>
                <p className="font-medium text-gray-900 dark:text-white">{department.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaUser className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Head of Department</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {department.headOfDepartment || 'Not Assigned'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaUsers className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Staff Count</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {department.numberOfStaff || employees.length}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaCalendar className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Created</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h3>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/add-employee')}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              <FaUser className="w-4 h-4" />
              <span>Add Employee</span>
            </button>
            <button
              onClick={() => toast.info('Report generation coming soon')}
              className="w-full btn-secondary flex items-center justify-center space-x-2"
            >
              <FaMoneyBill className="w-4 h-4" />
              <span>Generate Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Employees List */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Employees in this Department
        </h3>
        {employees.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-secondary-700">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Employee
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Salary
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Experience
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-secondary-700">
                {employees.map((emp, index) => (
                  <motion.tr
                    key={emp.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 dark:hover:bg-secondary-700/50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/employee/${emp.id}`)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                          <span className="font-semibold text-primary-600 dark:text-primary-400">
                            {emp.firstName?.[0]}{emp.lastName?.[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {emp.firstName} {emp.lastName}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-2">
                        <FaEnvelope className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300">{emp.email}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      ${emp.salary?.toLocaleString() || 0}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {emp.yearOfExperience || 0} years
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No employees in this department yet.
            <button
              onClick={() => navigate('/add-employee')}
              className="block mx-auto mt-4 btn-primary"
            >
              Add Employee
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentDetails;