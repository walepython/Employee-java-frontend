import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaUserCircle, FaArrowLeft, FaEdit, FaTrash, FaEnvelope, 
  FaBuilding, FaMoneyBill, FaCalendar, FaBriefcase, FaPrint,
  FaPhone, FaMapMarker, FaDownload
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import employeeService from '../services/employeeService';
import departmentService from '../services/departmentService';

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [employee, setEmployee] = useState(null);
  const [department, setDepartment] = useState(null);

  useEffect(() => {
    if (id) {
      fetchEmployeeDetails();
    } else {
      // If no ID, redirect to employees list
      navigate('/employees');
    }
  }, [id]);

  const fetchEmployeeDetails = async () => {
    try {
      setLoading(true);
      // Get employee data
      const emp = await employeeService.getEmployeeById(id);
      setEmployee(emp);
      
      // Get department data
      if (emp.departId) {
        const dept = await departmentService.getDepartmentById(emp.departId);
        setDepartment(dept);
      }
    } catch (error) {
      console.error('Error fetching employee details:', error);
      toast.error('Failed to load employee details');
      navigate('/employees');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEdit = () => {
    navigate(`/edit-employee/${id}`);
  };

  const handleDelete = () => {
    toast.success('Employee deleted successfully');
    navigate('/employees');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">Employee not found</p>
        <button
          onClick={() => navigate('/employees')}
          className="btn-primary mt-4"
        >
          Back to Employees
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
            onClick={() => navigate('/employees')}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-700 transition-colors"
          >
            <FaArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Employee Profile
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              {employee.firstName} {employee.lastName}
            </p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handlePrint}
            className="btn-secondary flex items-center space-x-2"
          >
            <FaPrint className="w-4 h-4" />
            <span>Print</span>
          </button>
          <button
            onClick={handleEdit}
            className="btn-primary flex items-center space-x-2"
          >
            <FaEdit className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            onClick={handleDelete}
            className="btn-danger flex items-center space-x-2"
          >
            <FaTrash className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Employee Profile Card */}
      <div className="card">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
              <FaUserCircle className="w-24 h-24 text-white" />
            </div>
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {employee.firstName} {employee.lastName}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 flex items-center space-x-2 mt-1">
                  <FaEnvelope className="w-4 h-4" />
                  <span>{employee.email}</span>
                </p>
                <p className="text-gray-500 dark:text-gray-400 flex items-center space-x-2 mt-1">
                  <FaBuilding className="w-4 h-4" />
                  <span>{department?.name || `Department ${employee.departId}`}</span>
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium">
                  Active Employee
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-gray-50 dark:bg-secondary-700/50 rounded-lg p-3 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">Age</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {employee.age} years
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-secondary-700/50 rounded-lg p-3 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">Experience</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {employee.yearOfExperince || 0} years
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-secondary-700/50 rounded-lg p-3 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">Salary</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  ${employee.salary?.toLocaleString() || 0}
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-secondary-700/50 rounded-lg p-3 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">Balance</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  ${employee.balance?.toLocaleString() || 0}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaUserCircle className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Full Name</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {employee.firstName} {employee.lastName}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaEnvelope className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                <p className="font-medium text-gray-900 dark:text-white">{employee.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaCalendar className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Age</p>
                <p className="font-medium text-gray-900 dark:text-white">{employee.age} years</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaBuilding className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Department</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {department?.name || `Department ${employee.departId}`}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaBriefcase className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Experience</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {employee.yearOfExperince || 0} years
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <FaCalendar className="w-5 h-5 text-primary-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Date Joined</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {employee.dateCreated ? new Date(employee.dateCreated).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Information */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Financial Information
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Salary</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  ${employee.salary?.toLocaleString() || 0}
                </p>
              </div>
              <FaMoneyBill className="w-5 h-5 text-green-500" />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Tax (15%)</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  ${employee.tax?.toLocaleString() || 0}
                </p>
              </div>
              <FaMoneyBill className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Balance</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  ${employee.balance?.toLocaleString() || 0}
                </p>
              </div>
              <FaMoneyBill className="w-5 h-5 text-blue-500" />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Compensation</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  ${(employee.salary + employee.balance)?.toLocaleString() || 0}
                </p>
              </div>
              <FaMoneyBill className="w-5 h-5 text-purple-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => window.location.href = `mailto:${employee.email}`}
          className="btn-primary flex items-center space-x-2"
        >
          <FaEnvelope className="w-4 h-4" />
          <span>Send Email</span>
        </button>
        <button
          onClick={handlePrint}
          className="btn-secondary flex items-center space-x-2"
        >
          <FaDownload className="w-4 h-4" />
          <span>Download Profile</span>
        </button>
      </div>
    </div>
  );
};

export default EmployeeDetails;