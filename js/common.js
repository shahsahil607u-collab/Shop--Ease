/* =====================================================
   COMMON.JS
   Handles: Cart, Auth, Navbar render, Toast notifications
===================================================== */

// --------- Static credentials for demo ---------
const STATIC_USER = {
  email: 'test@shop.com',
  password: '123456',
  name: 'Test User'
};

/* ---------- CART UTILITIES ---------- */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(product, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity
    });
  }
  saveCart(cart);
  showToast(`${product.title.substring(0, 30)}... added to cart!`, 'success');
}

function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
}

function updateQuantity(id, quantity) {
  if (quantity < 1) return;
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.quantity = quantity;
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem('cart');
  updateCartBadge();
}

function getCartTotal() {
  return getCart().reduce((acc, i) => acc + i.price * i.quantity, 0);
}

function getCartCount() {
  return getCart().reduce((acc, i) => acc + i.quantity, 0);
}

/* ---------- AUTH UTILITIES ---------- */
function getUser() {
  try { return JSON.parse(localStorage.getItem('user')); }
  catch { return null; }
}

function loginUser(email, password) {
  if (email === STATIC_USER.email && password === STATIC_USER.password) {
    const user = { email: STATIC_USER.email, name: STATIC_USER.name };
    localStorage.setItem('user', JSON.stringify(user));
    return { success: true };
  }
  return { success: false, message: 'Invalid email or password' };
}

function logoutUser() {
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

/* ---------- NAVBAR RENDERING ---------- */
function renderNavbar() {
  const user = getUser();
  const cartCount = getCartCount();

  const navbarHTML = `
    <nav class="navbar navbar-expand-lg custom-navbar fixed-top">
      <div class="container">
        <a class="navbar-brand fw-bold" href="index.html">
          <i class="bi bi-bag-heart-fill me-2"></i>ShopEase
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navMenu">
          <ul class="navbar-nav ms-auto align-items-lg-center">
            <li class="nav-item">
              <a class="nav-link" href="index.html"><i class="bi bi-house-door me-1"></i>Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="cart.html">
                <i class="bi bi-cart3 me-1"></i>Cart
                ${cartCount > 0 ? `<span class="badge bg-warning text-dark cart-badge" id="cartBadge">${cartCount}</span>` : `<span class="badge bg-warning text-dark cart-badge d-none" id="cartBadge">0</span>`}
              </a>
            </li>
            ${user ? `
              <li class="nav-item">
                <span class="nav-link"><i class="bi bi-person-circle me-1"></i>${user.name}</span>
              </li>
              <li class="nav-item">
                <button class="btn btn-outline-light btn-sm ms-2" onclick="logoutUser()">Logout</button>
              </li>
            ` : `
              <li class="nav-item">
                <a class="nav-link" href="login.html"><i class="bi bi-box-arrow-in-right me-1"></i>Login</a>
              </li>
            `}
          </ul>
        </div>
      </div>
    </nav>
  `;

  const placeholder = document.getElementById('navbar-placeholder');
  if (placeholder) placeholder.innerHTML = navbarHTML;
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count;
  badge.classList.toggle('d-none', count === 0);
}

/* ---------- FOOTER ---------- */
function renderFooter() {
  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) {
    placeholder.innerHTML = `
      <footer class="footer">
        <div class="container">
          <p class="mb-0">© ${new Date().getFullYear()} ShopEase. Built with HTML, CSS, JS & Bootstrap.</p>
        </div>
      </footer>
    `;
  }
}

/* ---------- TOAST NOTIFICATIONS ---------- */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container position-fixed top-0 end-0 p-3';
    document.body.appendChild(container);
  }
  const bg = type === 'success' ? 'bg-success' : type === 'error' ? 'bg-danger' : 'bg-primary';
  const toastEl = document.createElement('div');
  toastEl.className = `toast align-items-center text-white ${bg} border-0`;
  toastEl.setAttribute('role', 'alert');
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  container.appendChild(toastEl);
  const toast = new bootstrap.Toast(toastEl, { delay: 2500 });
  toast.show();
  toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
}

/* ---------- ROUTE GUARD ---------- */
function requireAuth() {
  if (!getUser()) {
    showToast('Please login to continue', 'error');
    setTimeout(() => window.location.href = 'login.html', 800);
    return false;
  }
  return true;
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderFooter();
});