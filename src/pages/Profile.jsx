import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUserCircle, FaEdit, FaSave, FaTimes, FaLock, FaEnvelope, FaUser, FaBuilding } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    userName: user?.userName || '',
    email: user?.email || 'user@example.com',
    role: user?.role || 'User',
    department: 'IT Department',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Profile</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">Manage your personal information</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
            isEditing
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-primary-600 hover:bg-primary-700 text-white'
          }`}
        >
          {isEditing ? (
            <>
              <FaTimes className="w-4 h-4" />
              <span>Cancel</span>
            </>
          ) : (
            <>
              <FaEdit className="w-4 h-4" />
              <span>Edit Profile</span>
            </>
          )}
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="card"
      >
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-8 pb-8 border-b border-gray-200 dark:border-secondary-700">
          <div className="relative">
            <FaUserCircle className="w-24 h-24 text-primary-600" />
            {isEditing && (
              <button className="absolute bottom-0 right-0 bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition-colors">
                <FaEdit className="w-4 h-4" />
              </button>
            )}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
            {user?.userName || 'User'}
          </h2>
          <p className="text-gray-500 dark:text-gray-400">{user?.role || 'User'}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FaUser className="inline mr-2 w-4 h-4" />
                Username
              </label>
              <input
                type="text"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                disabled={!isEditing}
                className={`input-field ${!isEditing && 'opacity-70 cursor-not-allowed'}`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FaEnvelope className="inline mr-2 w-4 h-4" />
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
                className={`input-field ${!isEditing && 'opacity-70 cursor-not-allowed'}`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FaLock className="inline mr-2 w-4 h-4" />
                Role
              </label>
              <input
                type="text"
                name="role"
                value={formData.role}
                disabled
                className="input-field opacity-70 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FaBuilding className="inline mr-2 w-4 h-4" />
                Department
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                disabled={!isEditing}
                className={`input-field ${!isEditing && 'opacity-70 cursor-not-allowed'}`}
              />
            </div>
          </div>

          {isEditing && (
            <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200 dark:border-secondary-700">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary flex items-center space-x-2"
              >
                <FaSave className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          )}
        </form>
      </motion.div>

      {/* Change Password Section */}
      <div className="card mt-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          <FaLock className="inline mr-2 w-4 h-4" />
          Change Password
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <input
              type="password"
              placeholder="Current Password"
              className="input-field"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="New Password"
              className="input-field"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Confirm New Password"
              className="input-field"
            />
          </div>
        </div>
        <button className="btn-primary mt-4">
          Update Password
        </button>
      </div>
    </div>
  );
};

export default Profile;