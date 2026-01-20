# Scope of Work (SoW)
HRMS – Time & Attendance System

## 1. Objective
To develop a functional HRMS Time & Attendance system that supports multiple clients, allowing employees to mark attendance via a mobile application and enabling administrators to manage employees and view attendance through a web-based admin console.

This project is developed as a functional prototype focusing on core attendance workflows.

## 2. User Roles
1. Super Admin – Manages all clients and system-wide data
2. Admin (Client HR) – Manages employees and attendance for assigned clients
3. Employee – Marks daily attendance using a mobile app

## 3. Key Features

### Employee Mobile App
- Login authentication
- Select work location (Office / WFH / Travel / External)
- Punch In with timestamp
- Punch Out with timestamp
- View daily and past attendance records

### Admin Web Console
- Admin login
- Create and manage clients
- Create and manage employees
- Assign employees to clients
- View attendance records of employees

## 4. Attendance Logic (MVP)
- One punch-in and one punch-out per day
- Working hours calculated based on punch time difference
- Attendance stored client-wise
- Location selection captured at punch-in

## 5. Technology Stack
- Backend: Node.js, Express.js
- Database: MongoDB (MongoDB Atlas)
- Mobile App: React Native (Expo)
- Admin Web App: React.js (Vite)
- Authentication: JWT
- Version Control: GitHub

## 6. AI-Assisted Development
- Minimum 75% of the code is generated using AI tools
- AI prompts, outputs, and corrections are documented separately
- AI is used for backend APIs, frontend UI components, and logic implementation

## 7. Out of Scope (Future Enhancements)
- Multi-level approvals
- Overtime & Comp-off rules
- Payroll integration
- Advanced shift and roster management
- Audit logs and policy versioning

## 8. Deliverables
- Functional mobile app (Employee)
- Functional web admin console
- Backend APIs with database
- Demo video
- Source code repository
