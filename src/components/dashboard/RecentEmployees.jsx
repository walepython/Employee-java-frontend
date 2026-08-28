import React from 'react';
import { FaUserCircle } from 'react-icons/fa';

const RecentEmployees = ({ employees }) => {
  if (!employees || employees.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No employees found
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-secondary-700">
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Employee
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Department
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Salary
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-secondary-700">
          {employees.map((employee) => (
            <tr key={employee.id} className="hover:bg-gray-50 dark:hover:bg-secondary-700/50 transition-colors">
              <td className="px-4 py-3">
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
              <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                Department {employee.departId}
              </td>
              <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                ${employee.salary?.toLocaleString() || 0}
              </td>
              <td className="px-4 py-3">
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                  Active
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentEmployees;