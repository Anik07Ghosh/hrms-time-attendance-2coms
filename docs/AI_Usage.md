# AI Usage Documentation
HRMS – Time & Attendance System

This project was developed under strict time constraints using AI-assisted development, as permitted and encouraged in the assessment instructions. More than 75% of the code was generated or refined using AI tools, with human validation, testing, and integration.

---

## 1. Backend Development (Node.js + Express + MongoDB)

### Prompt Used
"Create a Node.js Express backend for an HRMS Time and Attendance system with punch-in and punch-out functionality using MongoDB."

### AI Output
- Express server setup
- MongoDB connection using Mongoose
- Attendance schema with punchIn, punchOut, and totalHours
- REST APIs for punch-in and punch-out

### Human Corrections / Iterations
- Modified punch-out logic to always update the latest attendance record
- Added validation to prevent multiple punch-outs
- Added admin API to fetch all attendance records
- Fixed routing and middleware issues

---

## 2. Employee Mobile App (React Native – Expo)

### Prompt Used
"Create a React Native Expo mobile app for employees to punch in and punch out attendance using backend APIs."

### AI Output
- Basic UI with input field and buttons
- API integration using fetch
- State handling for attendance status

### Human Corrections / Iterations
- Fixed network issues by replacing localhost with LAN IP
- Added Android cleartext traffic support
- Improved error handling and user alerts
- Added console logs for debugging and validation

---

## 3. Admin Web Console (React + Vite)

### Prompt Used
"Create a simple React admin dashboard to display attendance records in a table."

### AI Output
- React component with table layout
- API call to fetch attendance data
- Display of punch-in, punch-out, and total hours

### Human Corrections / Iterations
- Fixed backend API endpoint mapping
- Updated API URL to match backend LAN IP
- Improved table rendering and empty-state handling

---

## 4. Debugging & Optimization

### Prompt Used
"Why is my punch-out not working in MongoDB and how to fix it?"

### AI Output
- Identified backend query issues
- Suggested safer logic to fetch latest attendance session
- Provided structured debugging approach

### Human Corrections / Iterations
- Implemented logging at backend and frontend
- Verified data flow through MongoDB
- Ensured end-to-end functional testing

---

## 5. AI Contribution Summary

- Backend APIs: AI-assisted
- Mobile UI & logic: AI-assisted
- Admin dashboard: AI-assisted
- Debugging & refinements: AI-assisted

Overall, more than 75% of the codebase was generated or refined using AI tools, with human supervision and testing to ensure correctness and functionality.
