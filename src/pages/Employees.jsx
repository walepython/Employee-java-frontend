import React, { useState, useEffect } from 'react';
import { downloadEmployeePDF, downloadEmployeeExcel } from '../utils/employeeExport';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaSearch, 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaEye,
  FaFilePdf,
  FaFileExcel, 
  FaFilter,
  FaSort,
  FaUserCircle
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import employeeService from '../services/employeeService';
import departmentService from '../services/departmentService';
import EmployeeModal from '../components/employees/EmployeeModal';

const Employees = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  useEffect(() => {
    fetchData();
  }, []);

  // In the fetchData function, update to handle the employee error
const fetchData = async () => {
  try {
    setLoading(true);
    const [employeesData, departmentsData] = await Promise.all([
      employeeService.getAllEmployees().catch(err => {
        console.warn('🔴 Failed to fetch employees:', err);
        return []; // Return empty array on error
      }),
      departmentService.getAllDepartments().catch(err => {
        console.warn('🔴 Failed to fetch departments:', err);
        return []; // Return empty array on error
      }),
    ]);
    setEmployees(employeesData || []);
    setDepartments(departmentsData || []);
  } catch (error) {
    console.error('Error fetching data:', error);
    toast.error('Failed to load data');
  } finally {
    setLoading(false);
  }
};

  const handleViewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setShowModal(true);
  };

  const handleEditEmployee = (id) => {
    navigate(`/edit-employee/${id}`);
  };

  const handleDeleteEmployee = (id) => {
    Swal.fire({
      title: 'Delete Employee?',
      text: 'This action cannot be undone!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await employeeService.deleteEmployee(id);
          toast.success('Department deleted successfully');
          fetchData();
        } catch (error) {
          console.error('🔴 Error deleting department:', error);
          toast.error('Failed to delete department');
        }
      }
    });
  };

  // Filter employees
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = 
      employee.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = 
      !selectedDepartment || employee.departId === parseInt(selectedDepartment);
    
    return matchesSearch && matchesDepartment;
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredEmployees.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  const getDepartmentName = (id) => {
    const dept = departments.find(d => d.id === id);
    return dept?.name || `Department ${id}`;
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Employees
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Manage your workforce efficiently
          </p>
        </div>
        <button
          onClick={() => navigate('/add-employee')}
          className="btn-primary flex items-center space-x-2"
        >
          <FaPlus className="w-4 h-4" />
          <span>Add Employee</span>
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="sm:w-64">
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="input-field"
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-secondary-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Employee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Salary
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Balance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Experience
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-secondary-700">
              {currentItems.map((employee) => (
                <motion.tr
                  key={employee.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50 dark:hover:bg-secondary-700/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <FaUserCircle className="w-10 h-10 text-primary-500" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {employee.firstName} {employee.lastName}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {employee.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400">
                      {getDepartmentName(employee.departId)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    ${employee.salary?.toLocaleString() || 0}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    ${employee.balance?.toLocaleString() || 0}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {employee.yearOfExperience || 0} years
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleViewEmployee(employee)}
                        className="p-1.5 text-primary-600 hover:text-primary-700 transition-colors"
                        title="View"
                      >
                        <FaEye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEditEmployee(employee.id)}
                        className="p-1.5 text-blue-600 hover:text-blue-700 transition-colors"
                        title="Edit"
                      >
                        <FaEdit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => downloadEmployeePDF(employee, getDepartmentName(employee.departId))}
                        className="p-1.5 text-red-500 hover:text-red-600 transition-colors"
                        title="Download PDF"
                      >
                        <FaFilePdf className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => downloadEmployeeExcel(employee, getDepartmentName(employee.departId))}
                        className="p-1.5 text-green-600 hover:text-green-700 transition-colors"
                        title="Download Excel"
                      >
                        <FaFileExcel className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteEmployee(employee.id)}
                        className="p-1.5 text-red-600 hover:text-red-700 transition-colors"
                        title="Delete"
                      >
                        <FaTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 dark:border-secondary-700">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredEmployees.length)} of {filteredEmployees.length} entries
              </p>
              <div className="flex space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-gray-300 dark:border-secondary-600 rounded-lg disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-secondary-700 transition-colors"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-gray-300 dark:border-secondary-600 rounded-lg disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-secondary-700 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Employee Modal */}
      {selectedEmployee && (
        <EmployeeModal
          employee={selectedEmployee}
          departmentName={getDepartmentName(selectedEmployee.departId)}
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setSelectedEmployee(null);
          }}
        />
      )}
    </div>
  );
};

export default Employees;