# 🚀 Quick Start - Firebase Setup in 5 Minutes

Follow these steps to get your MetroTex Hub connected to Firebase!

---

## ⚡ Step 1: Create Firebase Project (2 minutes)

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Click "Add project"**
3. **Project name**: `metrotex-hub` (or your preferred name)
4. **Click Continue**
5. **Disable Google Analytics** (or keep it enabled)
6. **Click "Create project"**
7. **Wait 30 seconds** for project creation
8. **Click "Continue"**

✅ Your Firebase project is ready!

---

## ⚡ Step 2: Add Web App (1 minute)

1. **Click the Web icon `</>`** (or "Add app")
2. **App nickname**: `MetroTex Hub`
3. **Click "Register app"**
4. **COPY the firebaseConfig object** - you'll need this!

Example of what you'll see:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "metrotex-hub.firebaseapp.com",
  databaseURL: "https://metrotex-hub-default-rtdb.firebaseio.com",
  projectId: "metrotex-hub",
  ...
};
```

5. **Click "Continue to console"**

---

## ⚡ Step 3: Enable Realtime Database (1 minute)

1. **Left sidebar** → Click **"Build"** → **"Realtime Database"**
2. **Click "Create Database"**
3. **Select location**: Choose closest to you (e.g., `us-central1`)
4. **Start in**: Select **"Test mode"** (for now)
5. **Click "Enable"**

✅ Database created!

---

## ⚡ Step 4: Set Database Rules (30 seconds)

1. **Click "Rules" tab** in Realtime Database
2. **Delete everything** and paste this:

```json
{
  "rules": {
    "metrotex": {
      ".read": true,
      ".write": true,
      "inventory": {
        ".indexOn": ["id", "category", "available"]
      },
      "requests": {
        ".indexOn": ["username", "status", "date"]
      }
    }
  }
}
```

3. **Click "Publish"**

✅ Rules configured!

---

## ⚡ Step 5: Update Your Website (30 seconds)

1. **Open `index.html`** in a text editor
2. **Find line ~265** (search for `firebaseConfig`)
3. **Replace the config** with YOUR config from Step 2

Before:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDEMOKEY123456789",  // ← DEMO KEY
  ...
};
```

After:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAbCdEfGhIj...",  // ← YOUR REAL KEY
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project-default-rtdb.firebaseio.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def"
};
```

4. **Save the file**

---

## ⚡ Step 6: Test It! (1 minute)

### Option A: Use a local server (Recommended)

**If you have Python:**
```bash
cd metrotex-hub
python -m http.server 8000
```
Then visit: http://localhost:8000

**If you have Node.js:**
```bash
npm install -g http-server
cd metrotex-hub
http-server
```

**If you have VS Code:**
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

### Option B: Just open the file
- Double-click `index.html`
- (May have CORS issues with Firebase)

---

## ✅ Verify It's Working

1. **Open the website**
2. **Press F12** (Open Developer Console)
3. **Look for**: `"Firebase initialized"` in the console
4. **Click "Employee Demo"** button
5. **Click "Login"**
6. **Add a tool to cart** and **submit request**
7. **Go to Firebase Console** → Realtime Database → Data tab
8. **You should see data** under `/metrotex/`

🎉 **Success!** Your database is working!

---

## 🔑 Login Credentials

### Employee:
- Username: `admin`
- Password: `password`

### Admin:
- Username: `admin`
- Password: `admin11234`

---

## 🐛 Troubleshooting

### Problem: "Firebase is not defined"
**Solution**: Serve files through http:// (not file://)

### Problem: "Permission denied"
**Solution**: Check your database rules are set correctly

### Problem: Data not appearing in Firebase
**Solution**: 
1. Check browser console for errors
2. Verify your Firebase config is correct
3. Make sure databaseURL is correct

### Problem: Can't find firebaseConfig in index.html
**Solution**: 
1. Open `index.html`
2. Press Ctrl+F (Find)
3. Search for: `firebaseConfig`
4. Should be around line 265

---

## 📊 View Your Data in Real-Time

1. **Firebase Console** → **Realtime Database** → **Data tab**
2. Keep this tab open
3. Perform actions in your app
4. **Watch the data update live!** ✨

Example structure you'll see:
```
metrotex/
  ├── inventory/
  │   ├── 0: {id: "T001", name: "DeWalt Cordless Drill", ...}
  │   ├── 1: {id: "T002", name: "Fluke Digital Multimeter", ...}
  │   └── ...
  └── requests/
      ├── 0: {id: "REQ-1234567890", username: "admin", ...}
      └── ...
```

---

## 🎯 What's Next?

✅ Test employee workflow:
1. Login as employee
2. Browse tools
3. Add to cart
4. Submit request

✅ Test admin workflow:
1. Logout
2. Login as admin
3. View pending requests
4. Approve request
5. Issue tools
6. Mark completed

✅ Watch database update in real-time!

---

## 💡 Pro Tips

- **Keep Firebase Console open** in another tab to monitor data
- **Use browser DevTools (F12)** to see Firebase logs
- **Test on multiple devices** - data syncs across all!
- **Export your data**: Firebase Console → ⋮ → Export JSON

---

## 📚 Need More Help?

- Full setup guide: See `FIREBASE_SETUP_GUIDE.md`
- Database rules: See `database.rules.json`
- Firebase docs: https://firebase.google.com/docs

---

**Ready? Let's go! 🚀**

Start with Step 1 and you'll be up and running in 5 minutes!
