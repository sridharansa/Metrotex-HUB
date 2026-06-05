# 🔧 MetroTex Hub - Tool Management System

A professional tool request and inventory management system with Firebase integration, smooth animations, and modern UI/UX.

![MetroTex Hub](logo.png)

---

## 🌟 Features

### For Employees
- ✅ Browse tool catalog with search and filters
- 🛒 Add tools to cart and submit requests
- 📊 Track request status in real-time
- 📜 View request history
- 🔔 Get notifications for status updates

### For Administrators
- ✅ View and manage all tool requests
- ✓ Approve or reject requests
- 📦 Manage inventory and stock levels
- ➕ Add new tools to catalog
- 📈 Monitor real-time statistics
- 🔄 Issue tools and mark as completed

### Technical Features
- 🔥 Firebase Realtime Database integration
- ✨ Smooth CSS animations and transitions
- 🎨 Professional light theme UI
- 📱 Fully responsive design
- 🚀 Real-time data synchronization
- 💾 Automatic localStorage fallback
- 🔐 Secure admin/employee separation

---

## 🚀 Quick Start

### Option 1: Quick Setup (5 minutes)
Follow **`QUICK_START.md`** for fastest setup!

### Option 2: Detailed Setup
Follow **`FIREBASE_SETUP_GUIDE.md`** for complete instructions

### Option 3: Just Test Locally
1. Open `index.html` in a browser
2. Use demo credentials (works without Firebase)
3. Data saves to localStorage

---

## 🔑 Demo Credentials

### Employee Access
- Username: `admin`
- Password: `password`

### Admin Access
- Username: `admin`
- Password: `admin11234`

---

## 📁 Project Structure

```
metrotex-hub/
├── index.html                          # Main HTML file
├── style.css                           # Professional light theme styles
├── app.js                              # JavaScript with Firebase integration
├── logo.png                            # MetroTex Hub logo
│
├── QUICK_START.md                      # 5-minute setup guide ⭐
├── FIREBASE_SETUP_GUIDE.md             # Detailed Firebase setup
├── WHERE_TO_UPDATE_CONFIG.txt          # Config location guide
├── FIREBASE_TEST_CHECKLIST.md          # Testing checklist
│
├── database.rules.json                 # Firebase rules (development)
├── database.rules.production.json      # Firebase rules (production)
└── firebase-config-template.js         # Config template
```

---

## 🔥 Firebase Setup Summary

### 1. Create Firebase Project
```
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Name: metrotex-hub
4. Create and enable Realtime Database
```

### 2. Update Configuration
```
1. Open index.html
2. Find firebaseConfig (line ~265)
3. Replace with your actual Firebase config
4. Save file
```

### 3. Set Database Rules
```
1. Go to Realtime Database → Rules
2. Paste rules from database.rules.json
3. Click Publish
```

### 4. Test It!
```
1. Open website in browser
2. Press F12 (check console)
3. Look for: "Firebase initialized" ✅
4. Login and test functionality
```

---

## 🎨 Color Scheme

```css
Dusty Pink:    #E6B7B7
Lavender:      #9558C6
Rich Purple:   #6A1B9A
Deep Violet:   #3B0A63
Near Black:    #1A001F
White:         #FFFFFF
Light BG:      #F8F9FA
```

---

## 🔄 Workflow Diagram

### Employee Flow
```
Login → Browse Catalog → Search/Filter → Add to Cart 
  → Submit Request → Pending → Approved → Issued → Completed
```

### Admin Flow
```
Login → View Requests → Check Inventory
  ├─ Available → Approve → Reserve → Issue → Complete
  └─ Not Available → Mark Out of Stock → Notify
```

---

## 📊 Database Structure

```javascript
metrotex/
├── inventory/              // Array of tools
│   └── [
│       {
│         id: "T001",
│         name: "Tool Name",
│         category: "Power Tools",
│         stock: 10,
│         available: 8,
│         desc: "Description"
│       }
│     ]
│
├── requests/              // Array of requests
│   └── [
│       {
│         id: "REQ-123",
│         username: "john.doe",
│         name: "John Doe",
│         items: [{id, name, category, qty}],
│         notes: "Request notes",
│         status: "pending|approved|issued|completed|outofstock",
│         date: "ISO date string"
│       }
│     ]
│
└── currentUser/           // Current logged in user
    └── {
        username: "admin",
        role: "employee|admin",
        name: "Display Name"
      }
```

---

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Database**: Firebase Realtime Database
- **Authentication**: Custom (Firebase Auth ready)
- **Hosting**: Any static hosting (Firebase Hosting ready)
- **Animations**: CSS3 + JavaScript
- **Icons**: Emoji-based (no external dependencies)

---

## 🧪 Testing

Run through the complete test checklist:
```bash
See FIREBASE_TEST_CHECKLIST.md
```

Key tests:
- ✅ Employee can browse and request tools
- ✅ Admin can approve/reject/issue/complete
- ✅ Inventory updates correctly
- ✅ Real-time sync works
- ✅ Data persists in Firebase

---

## 🚀 Deployment Options

### Option 1: Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Option 2: GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
# Enable GitHub Pages in repository settings
```

### Option 3: Netlify
```bash
# Drag and drop the folder into Netlify
# Or connect your Git repository
```

---

## 🔒 Security

### Development Mode (Current)
- Open read/write access
- Good for testing
- **DO NOT use in production**

### Production Mode
Use rules from `database.rules.production.json`:
- Authentication required
- Role-based access control
- Data validation
- Indexed queries

---

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE11 not supported

---

## 🐛 Troubleshooting

### Firebase not connecting?
1. Check firebaseConfig in index.html
2. Verify database rules
3. Check browser console for errors
4. Ensure internet connection

### Data not saving?
1. Check Firebase Console → Database
2. Verify rules allow write access
3. Check browser network tab
4. Clear browser cache

### Animations not smooth?
1. Use modern browser
2. Check hardware acceleration enabled
3. Close other tabs/apps

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| **QUICK_START.md** | 5-minute setup guide |
| **FIREBASE_SETUP_GUIDE.md** | Detailed Firebase setup |
| **WHERE_TO_UPDATE_CONFIG.txt** | Config location help |
| **FIREBASE_TEST_CHECKLIST.md** | Testing checklist |
| **database.rules.json** | Development rules |
| **database.rules.production.json** | Production rules |

---

## 🎯 Roadmap

Future enhancements:
- [ ] Email notifications
- [ ] Tool maintenance tracking
- [ ] Advanced reporting
- [ ] Mobile app (React Native)
- [ ] Barcode scanning
- [ ] Tool return reminders
- [ ] Multi-location support

---

## 📄 License

This project is for educational and internal business use.

---

## 👤 Admin Credentials

**IMPORTANT**: Change these in production!

Current admin credentials:
- Username: `admin`
- Password: `admin11234`

---

## 💡 Tips

1. **Keep Firebase Console open** in another tab to monitor real-time data
2. **Use browser DevTools** (F12) to debug
3. **Test workflows end-to-end** before deploying
4. **Backup your data regularly** (Firebase → Export JSON)
5. **Update security rules** before production

---

## 🆘 Support

For help:
1. Check **QUICK_START.md** first
2. Review **FIREBASE_SETUP_GUIDE.md**
3. Run **FIREBASE_TEST_CHECKLIST.md**
4. Check browser console errors
5. Visit [Firebase Documentation](https://firebase.google.com/docs)

---

## ✅ Quick Verification

After setup, verify:
- [ ] Login page loads
- [ ] Demo buttons work
- [ ] Employee dashboard displays
- [ ] Admin dashboard displays
- [ ] Can submit requests
- [ ] Can approve requests
- [ ] Data appears in Firebase Console
- [ ] Real-time sync works

---

**Made with ❤️ for MetroTex Hub**

*Professional Tool Management, Simplified.*
