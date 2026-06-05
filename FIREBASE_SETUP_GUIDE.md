# Firebase Setup Guide for MetroTex Hub

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: **metrotex-hub**
4. Click **Continue**
5. Disable Google Analytics (optional) or configure it
6. Click **Create project**
7. Wait for project creation to complete
8. Click **Continue**

## Step 2: Register Your Web App

1. In Firebase Console, click the **Web icon (</>) "Add app"**
2. Enter app nickname: **MetroTex Hub Web**
3. ✅ Check **"Also set up Firebase Hosting"** (optional)
4. Click **Register app**
5. **IMPORTANT**: Copy the Firebase configuration object shown

## Step 3: Enable Realtime Database

1. In the left sidebar, click **Build** → **Realtime Database**
2. Click **Create Database**
3. Select location (choose closest to your users, e.g., **us-central1**)
4. Choose starting mode:
   - **Test mode** (for development - allows read/write for 30 days)
   - **Locked mode** (for production - secure by default)
5. Click **Enable**

## Step 4: Configure Database Rules

1. Once database is created, click on **Rules** tab
2. Replace the rules with the following:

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

3. Click **Publish**

⚠️ **Security Note**: These rules are open for development. See production rules below.

## Step 5: Set Up Authentication (Optional but Recommended)

1. In left sidebar, click **Build** → **Authentication**
2. Click **Get started**
3. Click **Email/Password** provider
4. Toggle **Enable**
5. Click **Save**

### Add Admin User:
1. Go to **Authentication** → **Users** tab
2. Click **Add user**
3. Email: `admin@metrotex.com`
4. Password: `admin11234`
5. Click **Add user**

### Add Employee User:
1. Click **Add user** again
2. Email: `employee@metrotex.com`
3. Password: `password`
4. Click **Add user**

## Step 6: Get Your Firebase Config

After registering your app, you'll see something like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567",
  authDomain: "metrotex-hub.firebaseapp.com",
  databaseURL: "https://metrotex-hub-default-rtdb.firebaseio.com",
  projectId: "metrotex-hub",
  storageBucket: "metrotex-hub.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456ghi789"
};
```

## Step 7: Update Your Website

Open `index.html` and find the Firebase configuration section (around line 265):

Replace this:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDEMOKEY123456789",
  authDomain: "metrotex-hub.firebaseapp.com",
  databaseURL: "https://metrotex-hub-default-rtdb.firebaseio.com",
  projectId: "metrotex-hub",
  storageBucket: "metrotex-hub.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

With YOUR actual Firebase config copied from Firebase Console!

## Step 8: Test Your Setup

1. Open `index.html` in a browser
2. Open Browser Console (F12)
3. Look for message: **"Firebase initialized"**
4. Login and test creating requests
5. Go to Firebase Console → Realtime Database
6. You should see data appearing under `/metrotex/`

---

## Production Security Rules

When deploying to production, use these secure rules:

```json
{
  "rules": {
    "metrotex": {
      "inventory": {
        ".read": "auth != null",
        ".write": "auth != null && root.child('users').child(auth.uid).child('role').val() === 'admin'",
        ".indexOn": ["id", "category", "available"]
      },
      "requests": {
        ".read": "auth != null",
        ".write": "auth != null",
        ".indexOn": ["username", "status", "date"],
        "$requestId": {
          ".validate": "newData.hasChildren(['id', 'username', 'items', 'status', 'date'])"
        }
      },
      "users": {
        "$uid": {
          ".read": "auth != null && auth.uid === $uid",
          ".write": "auth != null && auth.uid === $uid"
        }
      }
    }
  }
}
```

---

## Troubleshooting

### Issue: "Firebase is not defined"
**Solution**: Make sure you're serving the files through a web server (not file://)
- Use VS Code Live Server extension
- Or run: `python -m http.server 8000`
- Then visit: `http://localhost:8000`

### Issue: "Permission denied"
**Solution**: Check your database rules allow read/write access

### Issue: Data not saving
**Solution**: 
1. Check browser console for errors
2. Verify your Firebase config is correct
3. Ensure database URL is correct

### Issue: "Network request failed"
**Solution**: Check your internet connection and Firebase project status

---

## Initial Data Structure

Your database will automatically create this structure:

```
metrotex/
├── inventory/
│   ├── 0: { id, name, category, stock, available, desc }
│   ├── 1: { id, name, category, stock, available, desc }
│   └── ...
├── requests/
│   ├── 0: { id, username, name, items, notes, status, date }
│   └── ...
└── currentUser/
    └── { username, role, name }
```

---

## Quick Start Commands

After setting up Firebase:

1. **View your database**:
   - Go to Firebase Console → Realtime Database
   - Click on Data tab

2. **Monitor in real-time**:
   - Keep the Data tab open
   - Perform actions in your app
   - Watch data update live!

3. **Export/Backup data**:
   - Click ⋮ (three dots) in Realtime Database
   - Select "Export JSON"

---

## Support & Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Realtime Database Guide](https://firebase.google.com/docs/database)
- [Firebase Console](https://console.firebase.google.com/)

---

## Next Steps

Once Firebase is working:

1. ✅ Test employee login and tool requests
2. ✅ Test admin approval workflow
3. ✅ Monitor database in real-time
4. ✅ Set up proper security rules
5. ✅ Deploy to Firebase Hosting (optional)

---

**Need Help?** Check browser console (F12) for Firebase connection logs!
