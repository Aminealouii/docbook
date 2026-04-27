# DocBook - Reservation System

A full-stack application for booking medical appointments.

## Project Structure

- `backend/` - Express.js API with Sequelize and MySQL
- `frontend/` - React app with Vite

## Setup

### Backend

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up MySQL database:
   - Install MySQL if not already installed
   - Create a database named `reservation_db`
   - Update `.env` file with your database credentials

4. Start the backend server:
   ```bash
   npm start
   ```

### Frontend

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Features

- User registration and authentication
- Doctor search and filtering
- Appointment booking
- Reservation management
- JWT-based authentication
- Responsive UI

## Technologies

- **Backend**: Node.js, Express.js, Sequelize, MySQL, JWT, bcrypt
- **Frontend**: React, Vite, Axios