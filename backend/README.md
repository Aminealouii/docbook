# Backend - Reservation System

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up MySQL database:
   - Create a database named `reservation_db`
   - Update `.env` file with your MySQL credentials

3. Run the server:
   ```bash
   npm start
   ```

## API Endpoints

### Auth
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user

### Reservations
- POST /api/reservations - Create reservation (requires auth)
- GET /api/reservations - Get user's reservations (requires auth)
- PUT /api/reservations/:id - Update reservation (requires auth)
- DELETE /api/reservations/:id - Delete reservation (requires auth)

## Models
- User: id, name, email, password, role
- Reservation: id, userId, date, time, service, status