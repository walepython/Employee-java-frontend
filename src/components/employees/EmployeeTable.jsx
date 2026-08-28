import React from 'react';
import { motion } from 'framer-motion';
import { FaUserCircle, FaEye, FaEdit, FaTrash, FaEnvelope } from 'react-icons/fa';

const EmployeeTable = ({ 
  employees = [], 
  departments = [],
  onView, 
  onEdit, 
  onDelete,
  loading = false 
}) => {
  const getDepartmentName = (id) => {
    const dept = departments.find(d => d.id === id);
    return dept?.name || `Department ${id}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">No employees found</p>
      </div>
    );
  }

  return (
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
          {employees.map((employee, index) => (
            <motion.tr
              key={employee.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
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
                {employee.yearOfExperince || 0} years
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center space-x-2">
                  {onView && (
                    <button
                      onClick={() => onView(employee)}
                      className="p-1.5 text-primary-600 hover:text-primary-700 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded transition-colors"
                      title="View"
                    >
                      <FaEye className="w-4 h-4" />
                    </button>
                  )}
                  {onEdit && (
                    <button
                      onClick={() => onEdit(employee.id)}
                      className="p-1.5 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-colors"
                      title="Edit"
                    >
                      <FaEdit className="w-4 h-4" />
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(employee.id)}
                      className="p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition-colors"
                      title="Delete"
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => window.location.href = `mailto:${employee.email}`}
                    className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-secondary-700 rounded transition-colors"
                    title="Email"
                  >
                    <FaEnvelope className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;