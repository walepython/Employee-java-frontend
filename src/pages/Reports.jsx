import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilePdf, FaFileExcel, FaFileAlt, FaDownload, FaUsers, FaBuilding, FaMoneyBill } from 'react-icons/fa';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import employeeService from '../services/employeeService';
import departmentService from '../services/departmentService';

const Reports = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportType, setReportType] = useState('employee');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [emps, depts] = await Promise.all([
        employeeService.getAllEmployees(),
        departmentService.getAllDepartments(),
      ]);
      setEmployees(emps);
      setDepartments(depts);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load report data');
    } finally {
      setLoading(false);
    }
  };

  const departmentName = (departId) =>
    departments.find((d) => d.id === departId)?.name || `Department ${departId}`;

  // ---- Build a plain rows/columns shape shared by both PDF + Excel ----
  const getTableConfig = () => {
    if (reportType === 'employee') {
      return {
        title: 'Employee Report',
        columns: ['Name', 'Email', 'Department', 'Salary'],
        rows: employees.map((e) => [
          `${e.firstName} ${e.lastName}`,
          e.email,
          departmentName(e.departId),
          e.salary ?? 0,
        ]),
      };
    }
    if (reportType === 'department') {
      return {
        title: 'Department Report',
        columns: ['Department', 'Head', 'Staff'],
        rows: departments.map((d) => [d.name, d.headOfDepartment || 'Not Assigned', d.numberOfStaff]),
      };
    }
    // salary
    return {
      title: 'Salary Report',
      columns: ['Name', 'Salary', 'Tax (15%)', 'Balance'],
      rows: employees.map((e) => [
        `${e.firstName} ${e.lastName}`,
        e.salary ?? 0,
        (e.salary ?? 0) * 0.15,
        (e.salary ?? 0) * 0.85,
      ]),
    };
  };

  const getReportData = () => {
    if (reportType === 'employee') return employees;
    if (reportType === 'department') return departments;
    return employees;
  };

  const generatePDF = () => {
    const { title, columns, rows } = getTableConfig();
    if (rows.length === 0) {
      toast.error('No data to export yet');
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(title, 14, 18);
    doc.setFontSize(10);
    doc.setTextColor(120);
    doc.text(`Generated ${new Date().toLocaleString()}`, 14, 24);

    autoTable(doc, {
      head: [columns],
      body: rows.map((row) =>
        row.map((cell) =>
          typeof cell === 'number' ? `$${cell.toLocaleString()}` : cell ?? ''
        )
      ),
      startY: 30,
      headStyles: { fillColor: [59, 130, 246] }, // matches your primary-500 blue
      styles: { fontSize: 9 },
    });

    doc.save(`${reportType}-report-${Date.now()}.pdf`);
    toast.success('PDF downloaded');
  };

  const generateExcel = () => {
    const { title, columns, rows } = getTableConfig();
    if (rows.length === 0) {
      toast.error('No data to export yet');
      return;
    }

    const sheetData = [columns, ...rows];
    const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

    // reasonable column widths so it isn't cramped when opened in Excel
    worksheet['!cols'] = columns.map(() => ({ wch: 22 }));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, title.slice(0, 31)); // sheet names cap at 31 chars

    XLSX.writeFile(workbook, `${reportType}-report-${Date.now()}.xlsx`);
    toast.success('Excel file downloaded');
  };

  const reportOptions = [
    {
      id: 'employee',
      title: 'Employee Report',
      icon: FaUsers,
      description: 'Complete list of all employees with their details',
      count: employees.length,
    },
    {
      id: 'department',
      title: 'Department Report',
      icon: FaBuilding,
      description: 'Department-wise employee distribution',
      count: departments.length,
    },
    {
      id: 'salary',
      title: 'Salary Report',
      icon: FaMoneyBill,
      description: 'Salary and tax summary for all employees',
      count: employees.length,
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reports</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-1">Generate and download reports</p>
      </div>

      {/* Report Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reportOptions.map((option) => (
          <motion.div
            key={option.id}
            whileHover={{ scale: 1.02 }}
            className={`card cursor-pointer transition-all duration-300 ${
              reportType === option.id
                ? 'border-2 border-primary-500 shadow-lg'
                : 'hover:shadow-xl'
            }`}
            onClick={() => setReportType(option.id)}
          >
            <div className="flex items-start space-x-4">
              <div className={`p-3 rounded-xl ${
                reportType === option.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
              }`}>
                <option.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white">{option.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{option.description}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                  <span className="font-medium">{option.count}</span> records
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Report Preview */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {reportOptions.find(r => r.id === reportType)?.title} Preview
          </h2>
          <div className="flex space-x-3">
            <button
              onClick={generatePDF}
              className="btn-secondary flex items-center space-x-2"
            >
              <FaFilePdf className="w-4 h-4" />
              <span>PDF</span>
            </button>
            <button
              onClick={generateExcel}
              className="btn-success flex items-center space-x-2"
            >
              <FaFileExcel className="w-4 h-4" />
              <span>Excel</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-secondary-700">
              <tr>
                {reportType === 'employee' && (
                  <>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Department</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Salary</th>
                  </>
                )}
                {reportType === 'department' && (
                  <>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Department</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Head</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Staff</th>
                  </>
                )}
                {reportType === 'salary' && (
                  <>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Salary</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Tax (15%)</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Balance</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-secondary-700">
              {getReportData().slice(0, 5).map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-secondary-700/50">
                  {reportType === 'employee' && (
                    <>
                      <td className="px-4 py-3 text-gray-900 dark:text-white">
                        {item.firstName} {item.lastName}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{item.email}</td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        {departmentName(item.departId)}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        ${item.salary?.toLocaleString()}
                      </td>
                    </>
                  )}
                  {reportType === 'department' && (
                    <>
                      <td className="px-4 py-3 text-gray-900 dark:text-white font-medium">{item.name}</td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        {item.headOfDepartment || 'Not Assigned'}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{item.numberOfStaff}</td>
                    </>
                  )}
                  {reportType === 'salary' && (
                    <>
                      <td className="px-4 py-3 text-gray-900 dark:text-white">
                        {item.firstName} {item.lastName}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        ${item.salary?.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        ${(item.salary * 0.15)?.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        ${(item.salary * 0.85)?.toLocaleString()}
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {getReportData().length > 5 && (
          <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
            Showing 5 of {getReportData().length} records
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;