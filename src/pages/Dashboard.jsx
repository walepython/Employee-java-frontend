import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaUsers, 
  FaBuilding, 
  FaMoneyBill, 
  FaUserPlus,
  FaArrowUp,
  FaArrowDown
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import employeeService from '../services/employeeService';
import departmentService from '../services/departmentService';
import StatCard from '../components/dashboard/StatCard';
import RecentEmployees from '../components/dashboard/RecentEmployees';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    monthlySalary: 0,
    newEmployees: 0,
  });
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [departmentData, setDepartmentData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [employees, departments] = await Promise.all([
        employeeService.getAllEmployees().catch(err => {
          console.warn('🔴 Failed to fetch employees:', err);
          return [];
        }),
        departmentService.getAllDepartments().catch(err => {
          console.warn('🔴 Failed to fetch departments:', err);
          return [];
        }),
      ]);

      const totalSalary = employees.reduce((sum, emp) => sum + (emp.salary || 0), 0);
      const newEmployees = employees.filter(emp => {
        const created = new Date(emp.dateCreated);
        const now = new Date();
        const diffTime = Math.abs(now - created);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= 30;
      });

      setStats({
        totalEmployees: employees.length,
        totalDepartments: departments.length,
        monthlySalary: totalSalary,
        newEmployees: newEmployees.length,
      });

      const recent = employees.slice(0, 5);
      setRecentEmployees(recent);

      const deptStats = departments.map(dept => ({
        name: dept.name,
        count: employees.filter(emp => emp.departId === dept.id).length,
      }));
      setDepartmentData(deptStats);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { title: 'Total Employees', value: stats.totalEmployees, icon: FaUsers, color: 'bg-primary-500', change: '+12%', changeType: 'increase' },
    { title: 'Departments', value: stats.totalDepartments, icon: FaBuilding, color: 'bg-green-500', change: '+3%', changeType: 'increase' },
    { title: 'Monthly Salary', value: `$${stats.monthlySalary.toLocaleString()}`, icon: FaMoneyBill, color: 'bg-yellow-500', change: '+8%', changeType: 'increase' },
    { title: 'New Employees', value: stats.newEmployees, icon: FaUserPlus, color: 'bg-purple-500', change: '+15%', changeType: 'increase' },
  ];

  const barChartData = {
    labels: departmentData.map(d => d.name),
    datasets: [{
      label: 'Employees by Department',
      data: departmentData.map(d => d.count),
      backgroundColor: ['rgba(59, 130, 246, 0.8)', 'rgba(34, 197, 94, 0.8)', 'rgba(234, 179, 8, 0.8)', 'rgba(168, 85, 247, 0.8)', 'rgba(239, 68, 68, 0.8)'],
      borderColor: ['rgb(59, 130, 246)', 'rgb(34, 197, 94)', 'rgb(234, 179, 8)', 'rgb(168, 85, 247)', 'rgb(239, 68, 68)'],
      borderWidth: 1,
    }],
  };

  const doughnutData = {
    labels: ['Male', 'Female'],
    datasets: [{
      label: 'Gender Distribution',
      data: [60, 40],
      backgroundColor: ['rgba(59, 130, 246, 0.8)', 'rgba(236, 72, 153, 0.8)'],
      borderColor: ['rgb(59, 130, 246)', 'rgb(236, 72, 153)'],
      borderWidth: 2,
    }],
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.userName || 'User'}!
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Here's what's happening with your organization today.
          </p>
        </div>
        <div className="flex space-x-3">
          <button onClick={() => navigate('/reports')} className="btn-primary">
            Generate Report
          </button>
          <button onClick={() => navigate('/employees')} className="btn-secondary">
            View All
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <StatCard key={index} {...stat} index={index} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Employees by Department
          </h3>
          <div className="h-64">
            <Bar data={barChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Gender Distribution
          </h3>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>
      </div>

      {/* Recent Employees Table */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Employees
          </h3>
          <button onClick={() => navigate('/employees')} className="text-primary-600 hover:text-primary-700 font-medium">
            View All →
          </button>
        </div>
        <RecentEmployees employees={recentEmployees} />
      </div>
    </div>
  );
};

export default Dashboard;