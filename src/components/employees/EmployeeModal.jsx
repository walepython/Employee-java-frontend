import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaUserCircle, FaEnvelope, FaBuilding, FaMoneyBill, FaCalendar, FaBriefcase, FaFilePdf, FaFileExcel } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { downloadEmployeePDF, downloadEmployeeExcel } from '../../utils/employeeExport';

const EmployeeModal = ({ employee, departmentName, isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen || !employee) return null;

  const handleEdit = () => {
    onClose();
    navigate(`/edit-employee/${employee.id}`);
  };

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
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-700 transition-colors"
          >
            <FaTimes className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>

          <div className="p-6">
            {/* Header */}
            <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-200 dark:border-secondary-700">
              <FaUserCircle className="w-20 h-20 text-primary-500" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {employee.firstName} {employee.lastName}
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  {employee.email}
                </p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
                <FaEnvelope className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white">{employee.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
                <FaBuilding className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Department</p>
                  <p className="font-medium text-gray-900 dark:text-white">{departmentName}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
                <FaMoneyBill className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Salary</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    ${employee.salary?.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
                <FaMoneyBill className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Balance</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    ${employee.balance?.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
                <FaMoneyBill className="w-5 h-5 text-red-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Tax</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    ${employee.tax?.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
                <FaBriefcase className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Experience</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {employee.yearOfExperience || 0} years
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
                <FaCalendar className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Date Created</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {employee.dateCreated ? new Date(employee.dateCreated).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
                <FaCalendar className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Age</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {employee.age} years
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200 dark:border-secondary-700">
            <div className="flex space-x-2">
                <button onClick={() => downloadEmployeePDF(employee, departmentName)} className="btn-secondary flex items-center space-x-2">
                  <FaFilePdf className="w-4 h-4" />
                  <span>PDF</span>
                </button>
                <button onClick={() => downloadEmployeeExcel(employee, departmentName)} className="btn-success flex items-center space-x-2">
                  <FaFileExcel className="w-4 h-4" />
                  <span>Excel</span>
                </button>
              </div>
              <button
                onClick={onClose}
                className="btn-secondary"
              >
                Close
              </button>
              <button
                onClick={handleEdit}
                className="btn-primary"
              >
                Edit Employee
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default EmployeeModal;