# 🚀 Quick Start - No Docker Required!

## ✅ Prerequisites Check

You have:
- ✅ Python 3.11.7
- ✅ Node.js v22.20.0
- ✅ npm 10.9.3

Perfect! You're ready to go.

---

## 🎯 Start the App (2 Steps)

### Step 1: Start Backend (Terminal 1)

```bash
cd autobiography-app\backend
start.bat
```

Wait until you see: `Uvicorn running on http://0.0.0.0:8000`

### Step 2: Start Web Frontend (Terminal 2)

```bash
cd autobiography-app\web
npm install
npm run dev
```

Wait until you see: `Local: http://localhost:5173/`

---

## 🌐 Open Your App

Visit: **http://localhost:5173**

(or http://localhost:3000 if Vite uses port 3000)

---

## 🎊 That's It!

Your app is now running with:
- ✅ Backend API at http://localhost:8000
- ✅ Web interface at http://localhost:5173
- ✅ SQLite database (no PostgreSQL needed)
- ✅ All features working!

---

## 📝 What to Do Next

1. **Click "Start Free"** on the landing page
2. **Register** with your email (any email works for testing)
3. **Create your first story**
4. **See it on your dashboard**

---

## 🛑 To Stop

Press `Ctrl+C` in both terminal windows.

---

## 💡 Troubleshooting

**Port 8000 already in use?**
```bash
# Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Port 5173/3000 already in use?**
```bash
# Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

---

**Simplified Setup**: Uses SQLite instead of PostgreSQL - no database installation needed!
