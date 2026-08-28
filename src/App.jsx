import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import MainLayout from './layouts/MainLayout';

// Pages
import Login from './pages/Login';
import Logout from './pages/Logout';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';
import EmployeeDetails from './pages/EmployeeDetails';
import Departments from './pages/Departments';
import AddDepartment from './pages/AddDepartment';
import DepartmentDetails from './pages/DepartmentDetails';
import Reports from './pages/Reports';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import EditDepartment from './pages/EditDepartment';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#22C55E',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/logout" element={<Logout />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            
            {/* Employee Routes */}
            <Route path="/employees" element={<Employees />} />
            <Route path="/add-employee" element={
              <ProtectedRoute requiredRole="ADMIN">
                <AddEmployee />
              </ProtectedRoute>
            } />
            <Route path="/edit-employee/:id" element={
              <ProtectedRoute requiredRole="ADMIN">
                <EditEmployee />
              </ProtectedRoute>
            } />
            <Route path="/employee/:id" element={<EmployeeDetails />} />
            <Route path="/employee/profile" element={<EmployeeDetails />} />

            {/* Department Routes */}
            <Route path="/departments" element={<Departments />} />
            <Route path="/add-department" element={
              <ProtectedRoute requiredRole="ADMIN">
                <AddDepartment />
              </ProtectedRoute>
            } />
            <Route path="/department/:id" element={<DepartmentDetails />} />
            <Route path="/edit-department/:id" element={<EditDepartment />} />

            {/* Other Routes */}
            <Route path="/reports" element={<Reports />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;