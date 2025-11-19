# 🚀 Quick Start Guide

Get the Book Library up and running in 5 minutes!

## Prerequisites Check

```bash
node --version    # Need v14+
npm --version     # Need v6+
mongod --version  # Need MongoDB
```

## Installation (5 Steps)

### 1️⃣ Clone & Navigate
```bash
git clone <repository-url>
cd booklibrary
```

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```bash
echo "MONGO_URI=mongodb://localhost:27017/booklibrary" > .env
echo "PORT=5001" >> .env
```

### 3️⃣ Frontend Setup
```bash
cd ../frontend
npm install
```

### 4️⃣ Start MongoDB
```bash
# macOS
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

### 5️⃣ Seed Database
```bash
cd ../backend
node seed.js
```

## Run the App

**Terminal 1 - Backend:**
```bash
cd backend
node server.js
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

**Open:** http://localhost:3000

## That's It! 🎉

Your Book Library is now running with:
- ✅ 15 sample books
- ✅ Full CRUD operations
- ✅ Search & filter functionality
- ✅ Beautiful UI with gradients

## Common Issues

**MongoDB not starting?**
```bash
# Check if running
brew services list  # macOS
```

**Port 5001 in use?**
```bash
# Kill process
lsof -ti:5001 | xargs kill -9
```

**Need help?** Check the full [README.md](README.md) for detailed troubleshooting.
