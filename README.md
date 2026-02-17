

📚 Library Management System (MERN)

A full-stack Library Management System web application built using Node.js, Express.js, MongoDB, and HTML/CSS/JavaScript.
This project allows Admins to manage books and Users to view and issue books in a modern dashboard-style interface.

🚀 Features
👨‍💼 Admin Panel

Add new books

Delete books

View all books in a table format

Manage library inventory

👤 User Panel

View all available books

Issue books

Simple dashboard UI

🔐 Authentication

User Registration

User Login

JWT Token based authentication

Role based access (Admin / User)

🛠️ Tech Stack
Frontend

HTML5

CSS3 (Modern UI + Glassmorphism design)

JavaScript (Fetch API)

Backend

Node.js

Express.js

Database

MongoDB Atlas

Tools

Mongoose

Nodemon

JWT (JSON Web Token)

bcryptjs


library-management-system/
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── admin.html
│   ├── user.html
│   ├── style.css
│
├── models/
│   ├── User.js
│   ├── Book.js
│   ├── Issue.js
│
├── routes/
│   ├── authRoutes.js
│   ├── bookRoutes.js
│   ├── issueRoutes.js
│
├── middleware/
│   ├── authMiddleware.js
│
├── server.js
├── package.json
├── .env
└── README.md


