# Visa Slot Alert Tool – The Flying Panda

## Overview

This is a mini internal tool built to track visa slot alerts for different countries and cities.
It allows users to create, view, update, and delete visa alerts through a simple UI backed by a REST API.

---

## Tech Stack

**Backend**

- Node.js
- Express
- File-based JSON storage

**Frontend**

- React (Vite)
- Fetch API
  cd frontend
  npm install
  npm run dev
  Frontend runs on http://localhost:5173

---

## Features

- Create visa slot alerts
- View all alerts in a table
- Update alert status (Active / Booked / Expired)
- Delete alerts
- Filter alerts by country

---

## Setup Instructions

### Backend

```bash
cd backend
npm install
npm run dev
```

### API Endpoints

- GET /alerts
- POST /alerts
- PUT /alerts/:id
- DELETE /alerts/:id

### Query Filters:

- /alerts?country=USA
- /alerts?status=Active

### Design Decisions

Used file-based JSON storage instead of a database to keep the tool lightweight and easy to run.
Separated routes, controllers, and middleware for clean architecture.
Implemented centralized error handling for consistent API responses.
Kept frontend UI minimal to focus on functionality and clarity.

## Bonus Features Implemented

- Pagination support for alert listing
- Backend input validation using custom middleware
- Environment variables for configuration
- Deployment considerations documented

## Deployment Notes

- Backend can be deployed on Render or Railway.
- Frontend can be deployed on Vercel or Netlify.
- Environment variables should be configured in the hosting platform.
- File-based storage should be replaced with a database in production.
