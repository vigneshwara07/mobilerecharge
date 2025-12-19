# VividCharge - Mobile Recharge Application

A full-stack mobile recharge application with React frontend and Node.js backend, integrated with MongoDB Atlas.

## 🚀 Features

- **User Authentication**: Secure signup/login with JWT
- **Virtual Wallet**: ₹5000 initial balance for users
- **Multiple Operators**: Jio, Airtel, VI, BSNL plans
- **Real-time Recharge**: Instant mobile recharge processing
- **Transaction History**: Complete recharge history tracking
- **Responsive Design**: Modern UI with Tailwind CSS
- **MongoDB Integration**: Cloud database with Atlas

## 🛠️ Tech Stack

- **Frontend**: React, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT tokens
- **Styling**: Tailwind CSS with custom components

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vigneshwara07/mobilerecharge.git
   cd mobilerecharge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `.env.example` to `.env.local`
   - Update MongoDB URI and JWT secret
   ```bash
   cp .env.example .env.local
   ```

4. **MongoDB Atlas Setup**
   - Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a new cluster (free tier)
   - Get connection string and update `.env.local`

5. **Start the application**
   ```bash
   npm start
   ```
   This runs both frontend (port 3000) and backend (port 5000)

## 🌐 Deployment

### Vercel (Frontend)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Railway/Heroku (Backend)
1. Create new app on Railway/Heroku
2. Connect GitHub repository
3. Set environment variables
4. Deploy backend service

## 📱 Usage

1. **Sign Up**: Create account with email and mobile
2. **Browse Plans**: View available recharge plans by operator
3. **Recharge**: Select plan, enter mobile number, confirm payment
4. **Dashboard**: View wallet balance and transaction history

## 🔧 API Endpoints

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/user` - Get current user
- `POST /api/recharge` - Process recharge
- `GET /api/history` - Get transaction history

## 🎨 Screenshots

- Modern dark theme with glass morphism effects
- Responsive design for all devices
- Intuitive user interface
- Real-time notifications

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Vigneshwara**
- GitHub: [@vigneshwara07](https://github.com/vigneshwara07)

---

⭐ Star this repository if you found it helpful!