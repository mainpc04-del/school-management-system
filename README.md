School Management System
Overview

School Management System is a web-based application developed to help schools manage students, teachers, classes, attendance, marks, and fee records efficiently.

The system provides a centralized platform where administrators can manage school data and teachers can perform academic tasks such as attendance tracking and marks management.

Project Type

Final Semester Software Engineering Project

Technologies Used
Frontend
HTML5
CSS3
JavaScript (Vanilla JS)
Backend
Node.js
Express.js
Database
MySQL
Authentication
JWT (JSON Web Token)
bcrypt
Main Features
Authentication
User login
Secure authentication
Role-based access control
Dashboard
Overview of school information
Student statistics
Teacher statistics
Class statistics
Fee statistics
Student Management
Add students
Edit students
Delete students
View student records
Search students
Teacher Management
Add teachers
Edit teachers
Delete teachers
View teacher records
Class Management
Create classes
Update classes
Delete classes
Assign teachers to classes
Attendance Management
Mark attendance
View attendance records
Track student presence
Marks Management
Add student marks
Edit marks
View academic records
Fee Management
Add fee records
Update payment status
View fee history
Track paid and unpaid fees
Settings
Update profile information
Change password
User Roles
Admin

Admin has full access to the system.

Responsibilities:

Manage students
Manage teachers
Manage classes
Manage attendance
Manage marks
Manage fees
Manage system settings
Teacher

Teacher has limited access.

Responsibilities:

View assigned classes
Mark attendance
Enter student marks
View student information
Project Structure
school-management-system/
│
├── frontend/
│   │
│   ├── pages/
│   │   ├── login.html
│   │   ├── dashboard.html
│   │   ├── students.html
│   │   ├── teachers.html
│   │   ├── classes.html
│   │   ├── attendance.html
│   │   ├── marks.html
│   │   ├── fees.html
│   │   └── settings.html
│   │
│   ├── css/
│   ├── js/
│   └── assets/
│
├── backend/
│   │
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middlewares/
│   ├── config/
│   ├── app.js
│   └── server.js
│
└── database/
    └── schema.sql
Database Tables
Users

Stores login information.

Students

Stores student records.

Teachers

Stores teacher records.

Classes

Stores class information.

Attendance

Stores attendance records.

Marks

Stores examination records.

Fees

Stores fee payment information.

System Workflow
User logs into the system.
Admin manages students, teachers, and classes.
Teachers mark attendance and enter marks.
Fee records are maintained by the administrator.
Dashboard provides an overview of school information.
Security Features
Password hashing using bcrypt
JWT authentication
Protected routes
Role-based authorization
Installation
Clone Repository
git clone <repository-url>
Navigate to Project
cd school-management-system
Install Dependencies
npm install
Configure Environment Variables

Create a .env file:

PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_management_system

JWT_SECRET=your_secret_key
Run Server
npm start

or

npm run dev
Future Improvements
Parent Portal
Student Portal
Report Generation
Email Notifications
Multi-language Support (English, Dari, Pashto)
Advanced Analytics Dashboard
Academic Purpose

This project was developed as a final semester Software Engineering project to demonstrate:

Full-stack web development
Database design
Authentication and authorization
CRUD operations
Client-server architecture
Software engineering principles
Authors

Software Engineering Students

License

This project is developed for educational and academic purposes.
