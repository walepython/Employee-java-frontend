import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaHome, 
  FaUsers, 
  FaUserPlus, 
  FaBuilding, 
  FaPlusCircle,
  FaChartBar,
  FaChartLine,
  FaCog,
  FaUser,
  FaSignOutAlt,
  FaFileAlt
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role?.toUpperCase().includes('ADMIN');

  const menuItems = [
    { path: '/dashboard', icon: FaHome, label: 'Dashboard' },
    { path: '/employees', icon: FaUsers, label: 'Employees' },
    { path: '/add-employee', icon: FaUserPlus, label: 'Add Employee' },
    { path: '/departments', icon: FaBuilding, label: 'Departments' },
    { path: '/add-department', icon: FaPlusCircle, label: 'Add Department' },
    { path: '/reports', icon: FaFileAlt, label: 'Reports' },
    { path: '/analytics', icon: FaChartLine, label: 'Analytics' },
    { path: '/profile', icon: FaUser, label: 'Profile' },
    { path: '/settings', icon: FaCog, label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    toast.success('You have been logged out');
    navigate('/login', { replace: true });
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 256 : 80 }}
      className="fixed left-0 top-0 h-full bg-secondary-900 dark:bg-secondary-800 text-white shadow-2xl z-50 overflow-hidden"
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-center h-20 border-b border-secondary-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-xl font-bold">E</span>
            </div>
            {isOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl font-bold"
              >
                EMS
              </motion.span>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-2 px-3">
            {menuItems.map((item) => {
              if ((item.path === '/add-employee' || item.path === '/add-department') && !isAdmin) {
                return null;
              }
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-primary-600 text-white shadow-lg'
                          : 'text-secondary-300 hover:bg-secondary-800 hover:text-white'
                      }`
                    }
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-sm font-medium"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Logout */}
        <div className="border-t border-secondary-700 p-3">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-secondary-300 hover:bg-secondary-800 hover:text-white transition-all duration-200"
          >
            <FaSignOutAlt className="w-5 h-5 flex-shrink-0" />
            {isOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm font-medium"
              >
                Logout
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;