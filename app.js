// MetroTex Hub - Professional Tool Management System with Firebase

// Demo credentials
const DEMO_CREDENTIALS = {
  employee: { username: 'admin', password: 'password' },
  admin: { username: 'admin', password: 'admin11234' }
};

// Database
let db = {
  inventory: [
    { id: 'T001', name: 'DeWalt Cordless Drill', category: 'Power Tools', stock: 5, available: 5, desc: 'Professional 20V cordless drill with brushless motor and LED work light' },
    { id: 'T002', name: 'Fluke Digital Multimeter', category: 'Measurement', stock: 3, available: 3, desc: 'True-RMS industrial multimeter for precise electrical troubleshooting' },
    { id: 'T003', name: 'Milwaukee Impact Wrench', category: 'Power Tools', stock: 4, available: 4, desc: 'High-torque impact wrench delivering 1000 ft-lbs fastening torque' },
    { id: 'T004', name: 'Bosch Laser Level', category: 'Measurement', stock: 2, available: 2, desc: 'Self-leveling green beam laser with smart pendulum leveling system' },
    { id: 'T005', name: 'Husqvarna Chainsaw', category: 'Power Tools', stock: 0, available: 0, desc: 'Professional 50cc gas chainsaw with X-Torq engine technology' },
    { id: 'T006', name: 'Klein Screwdriver Set', category: 'Hand Tools', stock: 8, available: 8, desc: '1000V insulated professional screwdrivers complete 8-piece set' },
    { id: 'T007', name: '3M Safety Helmet', category: 'Safety', stock: 12, available: 12, desc: 'SecureFit climbing helmet with advanced pressure diffusion technology' }
  ],
  requests: [],
  currentUser: null
};

// Cart
let cart = [];
let selectedCategory = 'all';
let currentRole = 'employee';

// Firebase setup check
let useFirebase = false;

// Initialize
window.addEventListener('DOMContentLoaded', () => {
  console.log('MetroTex Hub initializing...');
  
  // Hide loading immediately
  hideLoading();
  
  // Check Firebase availability
  if (typeof window.firebaseDb !== 'undefined') {
    console.log('Firebase available - using cloud database');
    useFirebase = true;
    loadFromFirebase();
  } else {
    console.log('Firebase not configured - using local storage');
    loadDatabase();
  }
  
  showPage('login-page');
  
  // Add smooth scroll
  document.documentElement.style.scrollBehavior = 'smooth';
});

// Firebase Functions
async function loadFromFirebase() {
  if (!useFirebase) return;
  
  showLoading();
  try {
    const dbRef = window.firebaseRef(window.firebaseDb, 'metrotex');
    const snapshot = await window.firebaseGet(dbRef);
    
    if (snapshot.exists()) {
      db = snapshot.val();
      console.log('Data loaded from Firebase');
    } else {
      console.log('No Firebase data, using defaults');
      await saveToFirebase();
    }
  } catch (error) {
    console.error('Firebase load error:', error);
    loadDatabase(); // Fallback to local
  }
  hideLoading();
}

async function saveToFirebase() {
  if (!useFirebase) {
    saveDatabase();
    return;
  }
  
  try {
    const dbRef = window.firebaseRef(window.firebaseDb, 'metrotex');
    await window.firebaseSet(dbRef, db);
    console.log('Data saved to Firebase');
  } catch (error) {
    console.error('Firebase save error:', error);
    saveDatabase(); // Fallback to local
  }
}

// Local Storage Functions
function loadDatabase() {
  const stored = localStorage.getItem('metrotex_db');
  if (stored) {
    db = JSON.parse(stored);
  }
  saveDatabase();
}

function saveDatabase() {
  localStorage.setItem('metrotex_db', JSON.stringify(db));
}

// Loading Overlay
function showLoading() {
  document.getElementById('loading').classList.add('show');
}

function hideLoading() {
  document.getElementById('loading').classList.remove('show');
}

// Page Navigation with Animation
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });
  
  setTimeout(() => {
    document.getElementById(pageId).classList.add('active');
    animatePageElements();
  }, 100);
}

function animatePageElements() {
  // Trigger animations for newly visible elements
  const elements = document.querySelectorAll('.card-hover, .tool-card, .stat-box');
  elements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'all 0.5s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 50);
  });
}

// Login
function switchTab(role) {
  currentRole = role;
  
  // Animate tab switch
  const employeeTab = document.getElementById('employee-tab');
  const adminTab = document.getElementById('admin-tab');
  
  employeeTab.classList.toggle('active', role === 'employee');
  adminTab.classList.toggle('active', role === 'admin');
  
  // Scale animation
  const activeTab = role === 'employee' ? employeeTab : adminTab;
  activeTab.style.transform = 'scale(0.95)';
  setTimeout(() => {
    activeTab.style.transform = 'scale(1)';
  }, 100);
}

function fillDemo(role) {
  currentRole = role;
  switchTab(role);
  
  const creds = DEMO_CREDENTIALS[role];
  document.getElementById('username').value = creds.username;
  document.getElementById('password').value = creds.password;
  
  // Animate input fields
  const inputs = document.querySelectorAll('.form-input');
  inputs.forEach((input, index) => {
    input.style.transform = 'scale(1.02)';
    setTimeout(() => {
      input.style.transform = 'scale(1)';
    }, 200 + (index * 100));
  });
  
  showToast('Demo credentials loaded - Click Login!');
}

async function handleLogin(e) {
  e.preventDefault();
  showLoading();
  
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  
  // Validate credentials
  const expectedCreds = DEMO_CREDENTIALS[currentRole];
  if (username !== expectedCreds.username || password !== expectedCreds.password) {
    hideLoading();
    showToast('Invalid credentials! Use demo buttons for quick access.');
    return;
  }
  
  db.currentUser = {
    username: username,
    role: currentRole,
    name: currentRole === 'admin' ? 'Administrator' : username.split('.').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  };
  
  await saveToFirebase();
  
  setTimeout(() => {
    hideLoading();
    
    if (currentRole === 'employee') {
      document.getElementById('employee-name').textContent = db.currentUser.name;
      document.getElementById('employee-initial').textContent = db.currentUser.name.charAt(0);
      showPage('employee-page');
      renderEmployeeDashboard();
    } else {
      showPage('admin-page');
      renderAdminDashboard();
    }
    
    showToast(`Welcome, ${db.currentUser.name}!`);
  }, 800);
}

function logout() {
  // Animate logout
  const currentPage = document.querySelector('.page.active');
  currentPage.style.opacity = '1';
  currentPage.style.transform = 'scale(1)';
  
  setTimeout(() => {
    currentPage.style.transition = 'all 0.4s ease';
    currentPage.style.opacity = '0';
    currentPage.style.transform = 'scale(0.95)';
  }, 100);
  
  setTimeout(async () => {
    db.currentUser = null;
    cart = [];
    await saveToFirebase();
    
    document.getElementById('login-form').reset();
    showPage('login-page');
    showToast('Logged out successfully');
    
    // Reset animations
    currentPage.style.transition = '';
    currentPage.style.opacity = '';
    currentPage.style.transform = '';
  }, 500);
}

// Employee Dashboard
function renderEmployeeDashboard() {
  const userRequests = db.requests.filter(r => r.username === db.currentUser.username);
  
  // Animate stat numbers
  animateNumber('emp-total', userRequests.length);
  animateNumber('emp-pending', userRequests.filter(r => r.status === 'pending').length);
  animateNumber('emp-approved', userRequests.filter(r => r.status === 'approved' || r.status === 'issued').length);
  animateNumber('emp-completed', userRequests.filter(r => r.status === 'completed').length);
  
  renderCatalog();
  renderCart();
  renderEmployeeRequests();
}

function animateNumber(elementId, targetNumber) {
  const element = document.getElementById(elementId);
  const duration = 1000;
  const start = parseInt(element.textContent) || 0;
  const increment = (targetNumber - start) / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if ((increment > 0 && current >= targetNumber) || (increment < 0 && current <= targetNumber)) {
      element.textContent = targetNumber;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

function renderCatalog() {
  const grid = document.getElementById('tools-grid');
  const searchVal = document.getElementById('search-input').value.toLowerCase();
  
  const filtered = db.inventory.filter(tool => {
    const matchSearch = tool.name.toLowerCase().includes(searchVal) || tool.desc.toLowerCase().includes(searchVal);
    const matchCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    return matchSearch && matchCategory;
  });
  
  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div><p>No tools found</p></div>';
    return;
  }
  
  grid.innerHTML = filtered.map((tool, index) => {
    const isAvailable = tool.available > 0;
    const cartItem = cart.find(c => c.id === tool.id);
    const inCart = cartItem ? cartItem.qty : 0;
    const canAdd = isAvailable && inCart < tool.available;
    
    return `
      <div class="tool-card" style="animation-delay: ${index * 0.05}s">
        <div class="tool-header">
          <div class="tool-name">${tool.name}</div>
          <span class="tool-badge ${isAvailable ? 'badge-available' : 'badge-out'}">
            ${isAvailable ? '✓ Available' : '✗ Out'}
          </span>
        </div>
        <div class="tool-category">${tool.category}</div>
        <div class="tool-desc">${tool.desc}</div>
        <div class="tool-stock">📦 Stock: ${tool.available}/${tool.stock}</div>
        <button class="btn-add-cart" onclick="addToCart('${tool.id}')" ${!canAdd ? 'disabled' : ''}>
          ${isAvailable ? '+ Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    `;
  }).join('');
}

function filterCatalog() {
  renderCatalog();
}

function setCategory(cat, btn) {
  selectedCategory = cat;
  
  // Animate category buttons
  document.querySelectorAll('.cat-btn').forEach(b => {
    b.classList.remove('active');
    b.style.transform = 'scale(1)';
  });
  
  btn.classList.add('active');
  btn.style.transform = 'scale(1.05)';
  setTimeout(() => {
    btn.style.transform = 'scale(1)';
  }, 200);
  
  renderCatalog();
}

function addToCart(toolId) {
  const tool = db.inventory.find(t => t.id === toolId);
  if (!tool || tool.available === 0) return;
  
  const existing = cart.find(c => c.id === toolId);
  
  if (existing) {
    if (existing.qty < tool.available) {
      existing.qty++;
    } else {
      showToast('⚠️ Maximum available quantity reached');
      return;
    }
  } else {
    cart.push({
      id: tool.id,
      name: tool.name,
      category: tool.category,
      qty: 1
    });
  }
  
  renderCart();
  renderCatalog();
  showToast(`✓ ${tool.name} added to cart`);
  
  // Animate cart icon
  const cartCount = document.getElementById('cart-count');
  cartCount.style.transform = 'scale(1.3)';
  setTimeout(() => {
    cartCount.style.transform = 'scale(1)';
  }, 200);
}

function renderCart() {
  const cartDiv = document.getElementById('cart-items');
  const actionsDiv = document.getElementById('cart-actions');
  const countSpan = document.getElementById('cart-count');
  
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  countSpan.textContent = totalItems;
  
  if (cart.length === 0) {
    cartDiv.innerHTML = '<div class="empty-state"><div class="empty-icon">🛒</div><p>Cart is empty</p></div>';
    actionsDiv.style.display = 'none';
    return;
  }
  
  actionsDiv.style.display = 'block';
  
  cartDiv.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-header">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateCart('${item.id}', -1)">−</button>
          <span class="cart-qty">${item.qty}</span>
          <button class="qty-btn" onclick="updateCart('${item.id}', 1)">+</button>
          <button class="btn-remove" onclick="removeFromCart('${item.id}')">×</button>
        </div>
      </div>
    </div>
  `).join('');
}

function updateCart(toolId, change) {
  const item = cart.find(c => c.id === toolId);
  const tool = db.inventory.find(t => t.id === toolId);
  
  if (!item || !tool) return;
  
  const newQty = item.qty + change;
  
  if (newQty <= 0) {
    removeFromCart(toolId);
    return;
  }
  
  if (newQty > tool.available) {
    showToast('⚠️ Maximum available quantity reached');
    return;
  }
  
  item.qty = newQty;
  renderCart();
  renderCatalog();
}

function removeFromCart(toolId) {
  const item = cart.find(c => c.id === toolId);
  cart = cart.filter(c => c.id !== toolId);
  renderCart();
  renderCatalog();
  showToast(`✓ ${item.name} removed from cart`);
}

async function submitRequest() {
  if (cart.length === 0) return;
  
  showLoading();
  
  const notes = document.getElementById('cart-notes').value || 'No additional notes';
  
  const request = {
    id: 'REQ-' + Date.now(),
    username: db.currentUser.username,
    name: db.currentUser.name,
    items: [...cart],
    notes: notes,
    status: 'pending',
    date: new Date().toISOString()
  };
  
  db.requests.unshift(request);
  await saveToFirebase();
  
  cart = [];
  document.getElementById('cart-notes').value = '';
  
  setTimeout(() => {
    hideLoading();
    renderEmployeeDashboard();
    showToast('✓ Request submitted successfully!');
  }, 1000);
}

function renderEmployeeRequests() {
  const div = document.getElementById('emp-requests');
  const userRequests = db.requests.filter(r => r.username === db.currentUser.username);
  
  if (userRequests.length === 0) {
    div.innerHTML = '<div class="empty-state"><div class="empty-icon">📜</div><p>No requests yet</p></div>';
    return;
  }
  
  div.innerHTML = userRequests.map((req, index) => `
    <div class="request-item" style="animation-delay: ${index * 0.1}s">
      <div class="request-id">${req.id}</div>
      <div class="request-tools">${req.items.map(i => `${i.name} (×${i.qty})`).join(', ')}</div>
      <div class="request-date">📅 ${new Date(req.date).toLocaleString()}</div>
      <span class="status-badge status-${req.status}">${req.status.toUpperCase()}</span>
    </div>
  `).join('');
}

// Admin Dashboard
function renderAdminDashboard() {
  const pendingReqs = db.requests.filter(r => r.status === 'pending');
  const outOfStock = db.inventory.filter(t => t.available === 0);
  const issued = db.requests.filter(r => r.status === 'issued');
  
  animateNumber('admin-pending', pendingReqs.length);
  animateNumber('admin-tools', db.inventory.length);
  animateNumber('admin-stock', outOfStock.length);
  animateNumber('admin-issued', issued.length);
  
  renderAdminRequests();
  renderInventory();
}

function renderAdminRequests() {
  const tbody = document.getElementById('admin-requests-table');
  
  if (db.requests.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6"><div class="empty-state"><div class="empty-icon">📋</div><p>No requests</p></div></td></tr>';
    return;
  }
  
  tbody.innerHTML = db.requests.map(req => {
    let actions = '';
    
    if (req.status === 'pending') {
      const allAvailable = req.items.every(item => {
        const tool = db.inventory.find(t => t.id === item.id);
        return tool && tool.available >= item.qty;
      });
      
      actions = `
        <button class="btn-approve" onclick="approveRequest('${req.id}')" ${!allAvailable ? 'disabled' : ''}>Approve</button>
        <button class="btn-reject" onclick="rejectRequest('${req.id}')">Reject</button>
      `;
    } else if (req.status === 'approved') {
      actions = `<button class="btn-issue" onclick="issueRequest('${req.id}')">Issue</button>`;
    } else if (req.status === 'issued') {
      actions = `<button class="btn-complete" onclick="completeRequest('${req.id}')">Complete</button>`;
    } else {
      actions = `<span class="status-badge status-${req.status}">${req.status.toUpperCase()}</span>`;
    }
    
    return `
      <tr>
        <td><strong>${req.id}</strong></td>
        <td>${req.name}</td>
        <td>${req.items.map(i => `${i.name} (×${i.qty})`).join('<br>')}</td>
        <td>${new Date(req.date).toLocaleDateString()}</td>
        <td><span class="status-badge status-${req.status}">${req.status.toUpperCase()}</span></td>
        <td><div class="action-btns">${actions}</div></td>
      </tr>
    `;
  }).join('');
}

async function approveRequest(reqId) {
  const req = db.requests.find(r => r.id === reqId);
  if (!req) return;
  
  showLoading();
  
  for (let item of req.items) {
    const tool = db.inventory.find(t => t.id === item.id);
    if (!tool || tool.available < item.qty) {
      hideLoading();
      showToast('⚠️ Insufficient stock!');
      return;
    }
  }
  
  req.items.forEach(item => {
    const tool = db.inventory.find(t => t.id === item.id);
    if (tool) tool.available -= item.qty;
  });
  
  req.status = 'approved';
  await saveToFirebase();
  
  setTimeout(() => {
    hideLoading();
    renderAdminDashboard();
    showToast('✓ Request approved!');
  }, 800);
}

async function rejectRequest(reqId) {
  const req = db.requests.find(r => r.id === reqId);
  if (!req) return;
  
  showLoading();
  req.status = 'outofstock';
  await saveToFirebase();
  
  setTimeout(() => {
    hideLoading();
    renderAdminDashboard();
    showToast('✗ Request marked as out of stock');
  }, 800);
}

async function issueRequest(reqId) {
  const req = db.requests.find(r => r.id === reqId);
  if (!req) return;
  
  showLoading();
  req.status = 'issued';
  await saveToFirebase();
  
  setTimeout(() => {
    hideLoading();
    renderAdminDashboard();
    showToast('✓ Tools issued!');
  }, 800);
}

async function completeRequest(reqId) {
  const req = db.requests.find(r => r.id === reqId);
  if (!req) return;
  
  showLoading();
  
  req.items.forEach(item => {
    const tool = db.inventory.find(t => t.id === item.id);
    if (tool) tool.available += item.qty;
  });
  
  req.status = 'completed';
  await saveToFirebase();
  
  setTimeout(() => {
    hideLoading();
    renderAdminDashboard();
    showToast('✓ Request completed!');
  }, 800);
}

function renderInventory() {
  const div = document.getElementById('inventory-list');
  
  div.innerHTML = db.inventory.map((tool, index) => `
    <div class="inventory-item" style="animation-delay: ${index * 0.05}s">
      <div class="inv-info">
        <h4>${tool.name}</h4>
        <div class="inv-category">${tool.category}</div>
      </div>
      <div class="inv-stock">
        <div class="stock-number">${tool.available}/${tool.stock}</div>
        <button class="btn-refill" onclick="refillStock('${tool.id}')">+ Refill</button>
      </div>
    </div>
  `).join('');
}

async function refillStock(toolId) {
  const tool = db.inventory.find(t => t.id === toolId);
  if (!tool) return;
  
  const amount = prompt('Enter quantity to add:', '5');
  if (!amount || isNaN(amount)) return;
  
  showLoading();
  
  const qty = parseInt(amount);
  tool.stock += qty;
  tool.available += qty;
  
  await saveToFirebase();
  
  setTimeout(() => {
    hideLoading();
    renderAdminDashboard();
    showToast(`✓ Added ${qty} units to ${tool.name}`);
  }, 800);
}

// Add Tool Modal
function openAddTool() {
  document.getElementById('add-tool-modal').classList.add('show');
  document.querySelector('.modal-content').style.transform = 'scale(0.9)';
  setTimeout(() => {
    document.querySelector('.modal-content').style.transition = 'transform 0.3s ease';
    document.querySelector('.modal-content').style.transform = 'scale(1)';
  }, 50);
}

function closeAddTool() {
  document.querySelector('.modal-content').style.transform = 'scale(0.9)';
  setTimeout(() => {
    document.getElementById('add-tool-modal').classList.remove('show');
    document.querySelector('.modal-content').style.transform = 'scale(1)';
  }, 200);
}

async function addNewTool(e) {
  e.preventDefault();
  showLoading();
  
  const name = document.getElementById('tool-name').value;
  const category = document.getElementById('tool-category').value;
  const stock = parseInt(document.getElementById('tool-stock').value);
  const desc = document.getElementById('tool-desc').value;
  
  const newTool = {
    id: 'T' + (Date.now() % 10000).toString().padStart(3, '0'),
    name: name,
    category: category,
    stock: stock,
    available: stock,
    desc: desc
  };
  
  db.inventory.push(newTool);
  await saveToFirebase();
  
  setTimeout(() => {
    hideLoading();
    closeAddTool();
    renderAdminDashboard();
    showToast('✓ New tool added!');
    e.target.reset();
  }, 800);
}

// Toast Notification
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
