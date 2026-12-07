Employee Management System Page 1
EMPLOYEE MANAGEMENT SYSTEM
Project README | React + Spring Boot + MySQL
Overview
The Employee Management System is a web application built with a React frontend and a Java Spring Boot
backend. It provides API-driven employee and department operations, applies role-based access control, and
calculates employee compensation values on the server when an employee is created or updated.
Technology Stack
l Frontend: React, React Router, React Hooks, Axios, Framer Motion, react-icons, and react-hot-toast.
l Backend: Java 21, Spring Boot 3.5.x, Spring Security, Spring Data JPA, and Hibernate.
l Database: MySQL, accessed through the configured datasource and HikariCP connection pool.
l API: REST-style HTTP endpoints served locally on port 8081 in the development setup described.
Main Capabilities
l Create employee records using employee details and a department identifier.
l Retrieve an individual employee record and associated department information.
l Retrieve the employee list for administrative use.
l Update employee details and recalculate compensation values.
l Retrieve employees associated with a department.
l Send an employee notification email after successful employee creation, where mail configuration is available.
l Apply authentication and authority checks to protected backend operations.
Local Development
Run the backend and frontend in their respective project directories using the commands and scripts defined in each
project's build configuration. The exact package scripts, Maven/Gradle command, and environment-variable names
were not supplied in the project details used for this document, so they should be copied from the actual project files
rather than guessed.
API Overview
Method Endpoint Purpose
POST /api/newemployee Create an employee
GET /api/employee/{id} Retrieve one employee
Employee Management System Page 2
Method Endpoint Purpose
GET /api/allemployees Retrieve all employees (admin-protected)
POST /api/updateemployee/{id} Update an employee (admin-protected)
GET /api/employees/{departId} Retrieve employees by department
Important Implementation Notes
l The backend EmployeeDto uses the property name yearOfExperience. Keep the frontend request property
spelling and capitalization aligned with the DTO.
l Salary, tax, and balance are calculated by backend service logic; clients should not be treated as the source of
truth for these values.
l The existing database schema was reported to contain the legacy column spelling year_of_experince, while the
Java property is yearOfExperience. Confirm the actual schema and entity mapping before changing either side.
l The individual-employee endpoint has had a USER authority annotation during development. Confirm the current
controller annotation and intended access policy before release.
l Never commit database passwords, Basic Authentication credentials, SMTP passwords, or other secrets to
source control.
Configuration and Deployment
Configure the database connection, authentication users and roles, and email settings using the project's existing
configuration mechanism. Use separate development and production values, keep secrets outside version control,
and verify CORS origins for the deployed frontend. Before deployment, test the API with the same role permissions
expected by the frontend.
Status of This README
This README is based on the implementation details shared during the project discussion. Confirm exact setup
commands, environment variable names, repository URL, screenshots, and any additional endpoints against the
current source code before publishing it as the definitive repository README.