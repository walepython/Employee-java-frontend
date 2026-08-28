import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

const StatCard = ({ title, value, icon: Icon, color, change, changeType, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="card hover:shadow-xl transition-shadow duration-300"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
            {value}
          </p>
        </div>
        <div className={`${color} p-3 rounded-xl text-white`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      <div className="mt-4 flex items-center space-x-2">
        {changeType === 'increase' ? (
          <FaArrowUp className="w-4 h-4 text-green-500" />
        ) : (
          <FaArrowDown className="w-4 h-4 text-red-500" />
        )}
        <span className={`text-sm font-medium ${
          changeType === 'increase' ? 'text-green-500' : 'text-red-500'
        }`}>
          {change}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          vs last month
        </span>
      </div>
    </motion.div>
  );
};

export default StatCard;