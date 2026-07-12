# MERN Stack Notes Management System

A complete, full-stack application built using the MERN stack (MongoDB, Express, React, Node.js) with a beautiful, modern UI powered by Tailwind CSS.

## Features

- **Authentication System**: Secure JWT-based registration and login with bcrypt password hashing.
- **Notes Management**: Create, read, update, and delete (CRUD) notes.
- **Search**: Instant, real-time search functionality.
- **Modern UI**: Fully responsive, dark-mode glassmorphism design using Tailwind CSS and Lucide React icons.
- **Protected Routes**: Frontend routing secured using React Router v6.

## Technologies Used

- **Frontend**: React (Vite), Tailwind CSS, React Router DOM, Axios, Lucide React, date-fns.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, jsonwebtoken, bcryptjs.

## Installation Instructions

### Prerequisites
- Node.js installed on your local machine
- MongoDB running locally or a MongoDB Atlas connection string

### 1. Clone or Download the Repository
Navigate to the root directory (`Task 6`).

### 2. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Make sure the `.env` file is configured correctly (it is already included):
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/notes-app
   JWT_SECRET=super_secret_jwt_key_12345
   ```
4. Start the backend server:
   ```bash
   node server.js
   # Or if you install nodemon globally: nodemon server.js
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   
The frontend will typically run on `http://localhost:5173`. Open your browser and navigate to this address.

## Project Structure

- `backend/`: Contains the Node.js API, routes, controllers, middleware, and database models.
- `frontend/`: Contains the React SPA, context providers, services, pages, and components.

## Author
Built with modern web development best practices.
