import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-secondary-800 border-t border-gray-200 dark:border-secondary-700 py-4 px-6 mt-8">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center space-x-1">
          <span>© {currentYear} Employee Management System.</span>
          <span>All rights reserved.</span>
        </div>
        <div className="flex items-center space-x-1 mt-2 md:mt-0">
          <span>Made with</span>
          <FaHeart className="text-red-500 animate-pulse" />
          <span>by Your Company</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;