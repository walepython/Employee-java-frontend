import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSave, FaTimes, FaBuilding, FaUsers, FaUser } from 'react-icons/fa';
import toast from 'react-hot-toast';
import departmentService from '../services/departmentService';

const AddDepartment = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    headOfDepartment: '',
    numberOfStaff: 0,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const departmentData = {
        name: formData.name,
        headOfDepartment: formData.headOfDepartment,
        numberOfStaff: parseInt(formData.numberOfStaff) || 0,
      };

      await departmentService.createDepartment(departmentData);
      toast.success('Department created successfully!');
      navigate('/departments');
    } catch (error) {
      console.error('Error creating department:', error);
      toast.error('Failed to create department. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add New Department</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">Create a new department in your organization</p>
        </div>
        <button
          onClick={() => navigate('/departments')}
          className="btn-secondary flex items-center space-x-2"
        >
          <FaTimes className="w-4 h-4" />
          <span>Cancel</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="card"
      >
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center">
                <FaBuilding className="w-10 h-10 text-primary-600 dark:text-primary-400" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FaBuilding className="inline mr-2" />
                Department Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter department name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FaUser className="inline mr-2" />
                Head of Department
              </label>
              <input
                type="text"
                name="headOfDepartment"
                value={formData.headOfDepartment}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter head of department name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FaUsers className="inline mr-2" />
                Number of Staff
              </label>
              <input
                type="number"
                name="numberOfStaff"
                value={formData.numberOfStaff}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter number of staff"
                min="0"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200 dark:border-secondary-700">
            <button
              type="button"
              onClick={() => navigate('/departments')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center space-x-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <FaSave className="w-4 h-4" />
                  <span>Create Department</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AddDepartment;