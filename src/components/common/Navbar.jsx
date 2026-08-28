import React from 'react';
import { FaBars, FaBell, FaMoon, FaSun, FaUserCircle } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ toggleSidebar, darkMode, toggleDarkMode }) => {
  const { user } = useAuth();

  return (
    <nav className="bg-white dark:bg-secondary-800 shadow-sm sticky top-0 z-40">
      <div className="px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-700 transition-colors"
          >
            <FaBars className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search employees, departments..."
              className="w-full px-4 py-2 pl-10 rounded-lg border border-gray-200 dark:border-secondary-600 bg-gray-50 dark:bg-secondary-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <svg
              className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-700 transition-colors"
          >
            {darkMode ? (
              <FaSun className="w-5 h-5 text-yellow-400" />
            ) : (
              <FaMoon className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {/* Notifications */}
          <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-700 transition-colors relative">
            <FaBell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3 border-l border-gray-200 dark:border-secondary-700 pl-4">
            <div className="flex items-center space-x-2">
              <FaUserCircle className="w-8 h-8 text-primary-600" />
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  {user?.userName || 'User'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user?.role || 'Role'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;