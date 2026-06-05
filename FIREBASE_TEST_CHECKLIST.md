# 🧪 Firebase Testing Checklist

Use this checklist to verify your Firebase setup is working correctly!

---

## ✅ Part 1: Initial Setup Verification

### Firebase Console
- [ ] Firebase project created
- [ ] Realtime Database enabled
- [ ] Database URL obtained (ends with `.firebaseio.com`)
- [ ] Database rules configured
- [ ] Rules published successfully

### Website Configuration
- [ ] `firebaseConfig` updated in `index.html`
- [ ] All 6 config values replaced (apiKey, authDomain, databaseURL, projectId, storageBucket, messagingSenderId, appId)
- [ ] File saved after changes
- [ ] Website served through HTTP (not file://)

---

## ✅ Part 2: Connection Test

### Browser Console Check
1. [ ] Open website in browser
2. [ ] Press F12 to open Developer Console
3. [ ] Look for message: `"Firebase initialized"` ✅
4. [ ] No red error messages about Firebase
5. [ ] Network tab shows successful connection to Firebase

### Firebase Console Check
1. [ ] Go to Firebase Console → Realtime Database
2. [ ] Click "Data" tab
3. [ ] Should see root level structure (may be empty initially)

---

## ✅ Part 3: Employee Workflow Test

### Login Test
- [ ] Click "Employee Demo" button on login page
- [ ] Credentials auto-filled (admin / password)
- [ ] Click "Login" button
- [ ] Successfully redirected to Employee Dashboard
- [ ] Username displayed in header
- [ ] Stats show zeros initially
- [ ] No console errors

### Browse Catalog Test
- [ ] Tool catalog loads with 7 tools
- [ ] Tools display correctly with names and descriptions
- [ ] Search box works (type "drill")
- [ ] Category filters work (click "Power Tools")
- [ ] Available/Out of Stock badges show correctly

### Cart & Request Test
- [ ] Click "Add to Cart" on an available tool
- [ ] Tool appears in "Request Cart" sidebar
- [ ] Cart count updates (shows "1")
- [ ] Click + button to increase quantity
- [ ] Click − button to decrease quantity
- [ ] Remove button works
- [ ] Add notes in textarea
- [ ] Click "Submit Request"
- [ ] Success toast notification appears
- [ ] Request appears in "My Requests" section
- [ ] Request shows as "PENDING" status

### Firebase Data Check
- [ ] Go to Firebase Console → Realtime Database → Data
- [ ] Expand `/metrotex/` node
- [ ] See `requests` array with your new request
- [ ] Request data includes: id, username, items, status, date
- [ ] Data updates in real-time (keep tab open)

---

## ✅ Part 4: Admin Workflow Test

### Admin Login
- [ ] Logout from employee account
- [ ] Click "Admin Demo" button
- [ ] Credentials auto-filled (admin / admin11234)
- [ ] Click "Login"
- [ ] Redirected to Admin Dashboard
- [ ] Header shows "METROTEX HUB - ADMIN"
- [ ] Purple gradient header displayed

### View Requests
- [ ] "Pending Requests" stat shows 1
- [ ] Request table shows the employee request
- [ ] Request shows employee name
- [ ] Tools list matches what was requested
- [ ] Status shows as "PENDING"
- [ ] "Approve" and "Reject" buttons visible

### Approve Request Test
- [ ] Click "Approve" button
- [ ] Loading spinner shows
- [ ] Success notification appears
- [ ] Status changes to "APPROVED"
- [ ] "Issue" button now visible
- [ ] Inventory stock decreased (check inventory panel)

### Issue Tools Test
- [ ] Click "Issue" button
- [ ] Status changes to "ISSUED"
- [ ] "Mark Complete" button appears
- [ ] Firebase data updates to "issued" status

### Complete Request Test
- [ ] Click "Mark Complete" button
- [ ] Status changes to "COMPLETED"
- [ ] Inventory stock increased (tools returned)
- [ ] Request moves to completed state

### Inventory Management Test
- [ ] Inventory panel shows all tools
- [ ] Stock numbers display correctly (available/total)
- [ ] Click "+ Refill" on a tool
- [ ] Enter quantity (e.g., 5)
- [ ] Stock numbers increase
- [ ] Firebase data updates

### Add New Tool Test
- [ ] Click "+ Add Tool" button
- [ ] Modal appears with form
- [ ] Fill in tool details:
  - Name: "Test Tool"
  - Category: "Hand Tools"
  - Stock: 10
  - Description: "Test description"
- [ ] Click "Add Tool"
- [ ] Modal closes
- [ ] New tool appears in inventory
- [ ] Firebase data includes new tool

---

## ✅ Part 5: Real-Time Sync Test

### Multi-Tab Test
1. [ ] Open website in 2 browser tabs
2. [ ] Login as employee in Tab 1
3. [ ] Login as admin in Tab 2
4. [ ] Submit request in Tab 1
5. [ ] Tab 2 automatically shows new request (refresh if needed)
6. [ ] Approve in Tab 2
7. [ ] Tab 1 shows updated status (refresh if needed)

### Firebase Console Live Monitor
1. [ ] Keep Firebase Console Data tab open
2. [ ] Perform any action in website
3. [ ] Watch data update in real-time
4. [ ] Verify data structure is correct

---

## ✅ Part 6: Error Handling Test

### Network Error Test
- [ ] Disconnect internet
- [ ] Try to submit request
- [ ] App gracefully handles error
- [ ] Reconnect internet
- [ ] Data syncs automatically

### Invalid Data Test
- [ ] Try to approve request with insufficient stock
- [ ] Error message appears
- [ ] Request stays in pending state

### Logout Test
- [ ] Logout from any account
- [ ] Redirected to login page
- [ ] Cart cleared
- [ ] No data persists

---

## 🎯 Success Criteria

### All tests should pass ✅

If any test fails:
1. Check browser console for errors
2. Verify Firebase config is correct
3. Check database rules
4. Ensure internet connection is stable
5. Try refreshing the page
6. Clear browser cache if needed

---

## 📊 Expected Database Structure

After all tests, your Firebase should look like this:

```
metrotex/
├── currentUser/
│   ├── username: "admin"
│   ├── role: "admin"
│   └── name: "Administrator"
├── inventory/
│   ├── 0: {id: "T001", name: "DeWalt Cordless Drill", category: "Power Tools", stock: 5, available: 3, desc: "..."}
│   ├── 1: {id: "T002", name: "Fluke Digital Multimeter", ...}
│   ├── ...
│   └── 7: {id: "T008", name: "Test Tool", category: "Hand Tools", stock: 10, available: 10, desc: "Test description"}
└── requests/
    └── 0: {
        id: "REQ-1234567890",
        username: "admin",
        name: "Admin",
        items: [{id: "T001", name: "DeWalt Cordless Drill", category: "Power Tools", qty: 2}],
        notes: "Test request",
        status: "completed",
        date: "2026-06-05T..."
    }
```

---

## 🐛 Common Issues & Solutions

### Issue: Firebase not initialized
**Solution**: Check firebaseConfig in index.html is correct

### Issue: Permission denied
**Solution**: Update database rules in Firebase Console

### Issue: Data not appearing
**Solution**: Refresh browser, check network tab for errors

### Issue: Requests not showing for admin
**Solution**: Make sure you're logged in as admin (username: admin, password: admin11234)

### Issue: Can't add to cart
**Solution**: Check tool availability, ensure stock > 0

---

## ✅ Final Checklist

After completing all tests:

- [ ] Employee can browse and request tools
- [ ] Admin can approve/reject requests
- [ ] Inventory updates correctly
- [ ] Real-time sync works
- [ ] Data persists in Firebase
- [ ] No console errors
- [ ] All workflows complete successfully

🎉 **If all checked, your Firebase integration is working perfectly!**

---

## 📝 Notes

Record any issues or observations here:

_______________________________________________
_______________________________________________
_______________________________________________

---

**Need Help?** 
- See `QUICK_START.md` for setup instructions
- See `FIREBASE_SETUP_GUIDE.md` for detailed guide
- Check browser console for specific error messages
