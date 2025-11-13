# Saktirx Creative Agency

A dark futuristic 3D website for Saktrix creative agency specializing in Branding, UI/UX Design, Packaging, and Digital Marketing.

## 🚀 Deployment to Vercel

Follow these steps to deploy your Saktirx project to Vercel:

### Prerequisites
- A Vercel account (free at [vercel.com](https://vercel.com))
- This repository pushed to GitHub, GitLab, or Bitbucket

### Deployment Steps

1. **Sign in to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in or create an account

2. **Create a New Project**
   - Click "New Project" in your dashboard
   - Import your Git repository (GitHub, GitLab, or Bitbucket)
   - If you haven't pushed your code yet, push it to one of these platforms first

3. **Configure Project Settings**
   - Framework Preset: `Vite`
   - Root Directory: Leave as is (root of your repository)
   - Build and Output Settings:
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`

4. **Environment Variables (if needed)**
   - If you have any environment variables, add them in the "Environment Variables" section
   - For this project, no special environment variables are required for the frontend

5. **Deploy**
   - Click "Deploy"
   - Vercel will automatically:
     - Clone your repository
     - Install dependencies
     - Run the build process
     - Deploy your site

6. **View Your Site**
   - Once deployment is complete, you'll get a URL like `your-project.vercel.app`
   - Your Saktirx website will be live!

### Custom Domain (Optional)
1. In your project dashboard, go to "Settings" > "Domains"
2. Add your custom domain
3. Follow the DNS configuration instructions provided by Vercel

### Redeployment
- Vercel automatically deploys new changes when you push to your connected Git repository
- You can also trigger manual deployments from the Vercel dashboard

## 🏗️ Project Structure

This project consists of two main parts:

1. **Frontend** (Root directory): React + Vite application with 3D graphics
2. **Backend** ([saktrix-backend](./saktrix-backend) directory): Node.js + Express API with MongoDB

```
├── src/                 # Frontend source code
├── saktrix-backend/     # Backend API
│   ├── controllers/     # Request handlers
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── config/          # Database configuration
│   └── server.js        # Entry point
├── public/              # Static assets
├── dist/                # Build output (generated)
└── package.json         # Frontend dependencies
```

## ☁️ Deployment Architecture

### Frontend Deployment (Vercel)
- Deploy the root directory to Vercel
- Serves the React application as a static site
- Build command: `npm run build`
- Output directory: `dist`

### Backend Deployment (Separate Hosting)
The backend API needs to be deployed separately since Vercel is primarily a frontend hosting platform. Options include:

1. **Render** (Recommended for simplicity)
2. **Heroku**
3. **Railway**
4. **DigitalOcean App Platform**

For Render deployment:
1. Create a new Web Service
2. Connect your GitHub repository
3. Set Root Directory to `saktrix-backend`
4. Set Build Command to `npm install`
5. Set Start Command to `npm start`
6. Add environment variables (MongoDB URI, etc.)

## 🔌 API Integration

The frontend communicates with the backend API for contact forms, portfolio items, and services. The API base URL is configured in the frontend code.

For local development, the API runs on `http://localhost:5000/api/`.

For production, you'll need to:
1. Deploy the backend separately
2. Update the API base URL in your frontend code to point to your deployed backend
3. Add CORS configuration to your backend to allow requests from your frontend domain

## 🔐 Environment Variables

### Frontend (.env file in root directory)
```env
# No frontend environment variables required for basic functionality
```

### Backend (.env file in saktrix-backend directory)
```env
NODE_ENV=production
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

## 🚀 Deployment Summary

### Vercel Frontend Deployment
1. Push code to GitHub/GitLab/Bitbucket
2. Import project to Vercel
3. Set framework to Vite
4. Deploy!

### Backend API Deployment (Render Example)
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set Root Directory to `saktrix-backend`
5. Set Build Command to `npm install`
6. Set Start Command to `npm start`
7. Add environment variables
8. Deploy!

## 🛠️ Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── App.tsx          # Main application component
├── main.tsx         # Entry point
└── style.css        # Global styles and Tailwind config
```

## Design Elements

- **Color Palette**: 
  - Neon Cyan: #00FFFF
  - Purple: #8A2BE2
  - Magenta: #FF00FF
  - Electric Blue: #00BFFF

- **Typography**:
  - Headings: Orbitron / Space Grotesk
  - Body: Poppins / Rajdhani

- **Animations**:
  - Floating elements with custom easing
  - Smooth scroll transitions
  - Interactive 3D logo with auto-rotation
  - Particle background with depth effect

## Customization

To modify the content:
1. Edit the service descriptions in `App.tsx`
2. Update portfolio items in the `portfolioItems` array
3. Adjust color scheme in `tailwind.config.js`
4. Modify 3D elements in the `SaktrixLogo3D` component

## Deployment

The site can be deployed to:
- Vercel
- Netlify
- GitHub Pages