import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

const currency = (n) => `$${(n ?? 0).toLocaleString()}`;

export const downloadEmployeePDF = (employee, departmentName = '') => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text('Employee Record', 14, 20);
  doc.setFontSize(10);
  doc.setTextColor(120);
  doc.text(`Generated ${new Date().toLocaleString()}`, 14, 26);

  autoTable(doc, {
    startY: 34,
    body: [
      ['Name', `${employee.firstName} ${employee.lastName}`],
      ['Email', employee.email || '—'],
      ['Age', employee.age ?? '—'],
      ['Department', departmentName || `Department ${employee.departId}`],
      ['Years of Experience', employee.yearOfExperience ?? 0],
      ['Salary', currency(employee.salary)],
      ['Tax', currency(employee.tax)],
      ['Balance', currency(employee.balance)],
      ['Date Created', employee.dateCreated || '—'],
    ],
    theme: 'plain',
    styles: { fontSize: 11, cellPadding: 4 },
    columnStyles: { 0: { fontStyle: 'bold', textColor: [80, 80, 80] } },
  });

  doc.save(`${employee.firstName}-${employee.lastName}-record.pdf`);
};

export const downloadEmployeeExcel = (employee, departmentName = '') => {
  const rows = [
    ['Field', 'Value'],
    ['Name', `${employee.firstName} ${employee.lastName}`],
    ['Email', employee.email || ''],
    ['Age', employee.age ?? ''],
    ['Department', departmentName || `Department ${employee.departId}`],
    ['Years of Experience', employee.yearOfExperience ?? 0],
    ['Salary', employee.salary ?? 0],
    ['Tax', employee.tax ?? 0],
    ['Balance', employee.balance ?? 0],
    ['Date Created', employee.dateCreated || ''],
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(rows);
  worksheet['!cols'] = [{ wch: 22 }, { wch: 30 }];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Employee Record');

  XLSX.writeFile(workbook, `${employee.firstName}-${employee.lastName}-record.xlsx`);
};