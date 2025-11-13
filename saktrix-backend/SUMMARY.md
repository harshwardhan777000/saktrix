# Saktrix Backend API - Summary

This is a complete backend API for the Saktrix Creative Agency website, built with Node.js, Express, and MongoDB.

## Project Structure

```
saktrix-backend/
├── server.js
├── package.json
├── .env
├── README.md
├── config/
│   └── db.js
├── models/
│   ├── Contact.js
│   ├── Service.js
│   └── Portfolio.js
├── controllers/
│   ├── contactController.js
│   ├── serviceController.js
│   └── portfolioController.js
└── routes/
    ├── contactRoutes.js
    ├── serviceRoutes.js
    └── portfolioRoutes.js
```

## Features Implemented

1. **Contact Form Handling**
   - Save contact form submissions to MongoDB
   - Return success/failure responses

2. **Services Management**
   - Add new services
   - Retrieve all services

3. **Portfolio Management**
   - Add new portfolio projects
   - Retrieve all portfolio projects

4. **Database Integration**
   - MongoDB connection setup
   - Mongoose schemas for all data models

5. **API Structure**
   - Clean route organization
   - Controller-based architecture
   - CORS and JSON parsing support

## API Endpoints

| Route | Method | Purpose |
|-------|--------|---------|
| /api/contact | POST | Save contact form messages |
| /api/services | GET | Fetch all services |
| /api/services | POST | Add a new service |
| /api/portfolio | GET | Fetch portfolio projects |
| /api/portfolio | POST | Add a new project |

## Setup Instructions

1. Clone the repository
2. Run `npm install` to install dependencies
3. Create a `.env` file with your MongoDB connection string:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
4. Run `npm run dev` to start the development server

## Deployment Notes

- Use MongoDB Atlas for database hosting
- Deploy backend to Render, Railway, or Vercel
- Connect to your frontend via API URLs