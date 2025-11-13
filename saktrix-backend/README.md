# Saktrix Backend API

This is the backend API for the Saktrix Creative Agency website, built with Node.js, Express, and MongoDB.

## Features

- Contact form submissions (save and send confirmation)
- Services management (add/get services dynamically)
- Portfolio management (add/get project data)
- Database connection with MongoDB (Atlas)
- Secure and clean API endpoints
- Support for CORS and JSON parsing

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

## Setup

1. Clone the repository
2. Run `npm install` to install dependencies
3. Create a `.env` file with your MongoDB connection string:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
4. Run `npm run dev` to start the development server

## API Endpoints

### Contact

- `POST /api/contact` - Save contact form messages

### Services

- `GET /api/services` - Fetch all services
- `POST /api/services` - Add a new service

### Portfolio

- `GET /api/portfolio` - Fetch portfolio projects
- `POST /api/portfolio` - Add a new project

## MongoDB Schemas

### Contact

```javascript
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now },
});
```

### Service

```javascript
const serviceSchema = new mongoose.Schema({
  title: String,
  description: String,
  icon: String,
});
```

### Portfolio

```javascript
const portfolioSchema = new mongoose.Schema({
  projectName: String,
  image: String,
  category: String,
  description: String,
  liveLink: String,
});
```

## Deployment

- Use MongoDB Atlas for database hosting
- Deploy backend to Render, Railway, or Vercel
- Connect to your frontend via API URLs