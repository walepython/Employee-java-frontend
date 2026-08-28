import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSave, FaTimes, FaBuilding } from 'react-icons/fa';
import toast from 'react-hot-toast';
import departmentService from '../services/departmentService';

const EditDepartment = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    headOfDepartment: '',
    numberOfStaff: '',
  });

  useEffect(() => {
    fetchDepartment();
  }, [id]);

  const fetchDepartment = async () => {
    try {
      setLoading(true);
      const department = await departmentService.getDepartmentById(id);

      setFormData({
        name: department.name || '',
        headOfDepartment: department.headOfDepartment || '',
        numberOfStaff: department.numberOfStaff?.toString() || '',
      });
    } catch (error) {
      console.error('Error fetching department:', error);
      toast.error('Failed to load department data');
      navigate('/departments');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const departmentData = {
        name: formData.name,
        headOfDepartment: formData.headOfDepartment,
        numberOfStaff: parseInt(formData.numberOfStaff) || 0,
      };

      await departmentService.updateDepartment(id, departmentData);
      toast.success('Department updated successfully!');
      navigate('/departments');
    } catch (error) {
      console.error('Error updating department:', error);
      toast.error('Failed to update department. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Edit Department</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">Update department information</p>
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
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Department Name *
              </label>
              <div className="relative">
                <FaBuilding className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Head of Department
              </label>
              <input
                type="text"
                name="headOfDepartment"
                value={formData.headOfDepartment}
                onChange={handleChange}
                className="input-field"
                placeholder="Not Assigned"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Number of Staff
              </label>
              <input
                type="number"
                name="numberOfStaff"
                value={formData.numberOfStaff}
                onChange={handleChange}
                className="input-field"
                min="0"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                This is usually kept in sync automatically as employees are added or moved — edit it directly only if you need to correct it.
              </p>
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
              disabled={submitting}
              className="btn-primary flex items-center space-x-2"
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <FaSave className="w-4 h-4" />
                  <span>Update Department</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default EditDepartment;