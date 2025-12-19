# VividCharge Setup Guide

## MongoDB Atlas Setup

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/atlas
   - Sign up for a free account
   - Create a new cluster (free tier is sufficient)

2. **Get Connection String**
   - In Atlas dashboard, click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `vividcharge`

3. **Update Environment Variables**
   - Open `.env.local` file
   - Replace the MongoDB URI with your actual connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vividcharge?retryWrites=true&w=majority
   JWT_SECRET=your_secure_jwt_secret_here
   PORT=5000
   ```

## Installation & Running

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Application**
   ```bash
   npm start
   ```
   This will start both frontend (port 3000) and backend (port 5000)

   Or run them separately:
   ```bash
   # Terminal 1 - Backend
   npm run server
   
   # Terminal 2 - Frontend  
   npm run dev
   ```

## Features

- **Authentication**: Sign up/Login with email or mobile
- **Wallet System**: Virtual wallet with ₹5000 initial balance
- **Recharge Plans**: Multiple operators (Jio, Airtel, VI, BSNL)
- **Transaction History**: Track all recharges
- **Responsive Design**: Works on desktop and mobile

## API Endpoints

- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - User login
- `GET /api/user` - Get current user
- `POST /api/recharge` - Process recharge
- `GET /api/history` - Get recharge history

## Fallback Mode

If MongoDB connection fails, the app automatically falls back to localStorage-based mock API for development purposes.