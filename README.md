# Real-Time Expert Session Booking System

A full-stack, production-ready MERN (MongoDB, Express, React, Node.js) application that allows users to find experts across various domains and book real-time sessions. The system handles race conditions, polling for real-time availability updates, and features a responsive, premium UI.

## Features

### Frontend (React + Vite + Tailwind CSS v4)
- **Expert Listing**: Displays experts with debounced search, category filtering, and pagination.
- **Expert Detail**: Shows expert profile with real-time slot availability. Uses custom `usePolling` hook to poll the backend every 5 seconds for slot updates.
- **Booking Flow**: Validated booking form. Immediate visual feedback via toasts and success screen.
- **My Bookings**: Search your booking history via email.
- **UI/UX**: Modern glassmorphism design, gradient texts, smooth micro-animations, skeleton loaders, and responsive grid layouts.

### Backend (Node.js + Express + MongoDB)
- **Robust Schema**: Uses a critical compound unique index (`{ expertId: 1, date: 1, timeSlot: 1 }`) to handle concurrent race conditions and prevent double-booking at the database level.
- **RESTful API**: Standardized JSON responses with centralized error handling.
- **Data Validation**: Request validation using `express-validator`.
- **Security**: Implements CORS and Helmet.
- **Seed Script**: Comes with a data seeder to quickly populate the database with diverse experts and realistic time slots.

---

## Quick Start Setup

### Prerequisites
- Node.js (v16+ recommended)
- MongoDB (Local instance or MongoDB Atlas URL)

### 1. Database Setup
Ensure you have MongoDB running locally, or have a connection string ready.

### 2. Backend Setup
```bash
cd backend
npm install

# (Optional) The .env is already configured for local dev:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/expert_booking
# CLIENT_URL=http://localhost:5173

# Seed the database with dummy experts
npm run seed

# Start the backend server (dev mode with nodemon)
npm run dev
```
The server will start on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal.
```bash
cd frontend
npm install

# Start the Vite development server
npm run dev
```
The application will be available at `http://localhost:5173`.

---

## Technical Architecture Notes

### Real-Time Slot Update (No WebSockets)
As requested, real-time availability is achieved via a client-side polling mechanism. 
- The `ExpertDetail` component uses a custom `usePolling` hook.
- Every 5 seconds, it fetches the latest expert data via `GET /experts/:id`.
- The backend dynamically calculates booked slots based on the `Booking` collection and returns `availableSlotsWithStatus`, which the frontend uses to automatically disable newly booked slots without requiring a page refresh.

### Preventing Double Booking (Race Condition Handling)
To prevent two users from booking the exact same slot at the exact same millisecond:
1. The MongoDB `Booking` schema implements: `bookingSchema.index({ expertId: 1, date: 1, timeSlot: 1 }, { unique: true });`.
2. When a concurrent booking is attempted, the database throws an `11000` Duplicate Key Error.
3. The global error handler catches this specific error and translates it into an HTTP `409 Conflict` response with a user-friendly message.
4. The frontend catches the 409 error, displays a toast, and refreshes the slots.
