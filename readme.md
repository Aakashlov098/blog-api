📘 Blog API – Express + MongoDB + JWT Authentication

A simple and powerful Blog API built using Node.js, Express, MongoDB, and JWT Authentication.
It supports full CRUD operations, user registration, login, and protected routes using middleware. 🔐

🚀 Features

✨ User Registration & Login (JWT Authentication)

📝 Create, Read, Update, Delete blogs

🔒 Protected routes using middleware

📄 RESTful API structure

🗄️ MongoDB + Mongoose for database

📁 Project Structure
/api
 ├── /auth
 │     ├── register
 │     └── login
 ├── /blogs
 │     ├── add blog
 │     ├── get all blogs
 │     ├── get single blog
 │     ├── update blog
 │     └── delete blog
 └── middleware
       └── protect (JWT verification)

🔐 Authentication Routes
➕ Register User

POST /api/auth/register
Registers a new user.

🔑 Login User

POST /api/auth/login
Logs in a user and returns a JWT token.

📝 Blog Routes
📄 Get All Blogs

GET /api/blogs/
Returns all blogs.

🔍 Get Single Blog

GET /api/blogs/:id
Returns a specific blog by ID.

✍️ Add Blog (Protected)

POST /api/blogs/
Only logged-in users can add a blog.

♻️ Update Blog (Protected)

PUT /api/blogs/:id
Only the owner can update their blog.

🗑️ Delete Blog (Protected)

DELETE /api/blogs/:id
Only the owner can delete their blog.

🛡️ Middleware (JWT Protect)

This middleware verifies the user token and protects private routes like:

Add Blog

Update Blog

Delete Blog

If the token is missing or invalid → ❌ Access Denied

▶️ How to Run
npm install
npm start