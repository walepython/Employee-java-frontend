import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaBuilding, FaUsers, FaUser, FaMoneyBill, FaEdit } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const DepartmentModal = ({ department, employees = [], isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen || !department) return null;

  const totalSalary = employees.reduce((sum, emp) => sum + (emp.salary || 0), 0);
  const averageSalary = employees.length > 0 ? totalSalary / employees.length : 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-700 transition-colors"
          >
            <FaTimes className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>

          <div className="p-6">
            {/* Header */}
            <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-200 dark:border-secondary-700">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center">
                <FaBuilding className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {department.name}
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  {department.headOfDepartment || 'No Head Assigned'}
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  navigate(`/edit-department/${department.id}`);
                }}
                className="btn-primary flex items-center space-x-2"
              >
                <FaEdit className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-gray-50 dark:bg-secondary-700/50 rounded-lg text-center">
                <FaUsers className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Staff</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {employees.length}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-secondary-700/50 rounded-lg text-center">
                <FaMoneyBill className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Salary</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${totalSalary.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-secondary-700/50 rounded-lg text-center">
                <FaUser className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">Average Salary</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${Math.round(averageSalary).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Employees List */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Employees in this Department
              </h3>
              {employees.length > 0 ? (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {employees.map((emp) => (
                    <div
                      key={emp.id}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-700 transition-colors"
                    >
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {emp.firstName} {emp.lastName}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{emp.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900 dark:text-white">
                          ${emp.salary?.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {emp.yearOfExperience || 0} years exp.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No employees in this department yet.
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default DepartmentModal;