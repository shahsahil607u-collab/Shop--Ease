/* =====================================================
   CART.JS — Render cart, update, remove, checkout
===================================================== */

function renderCart() {
    // Require login to view cart
    if (!requireAuth()) return;

    const container = document.getElementById('cartContent');
    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = `
      <div class="text-center py-5">
        <i class="bi bi-cart-x" style="font-size:80px;color:#ccc;"></i>
        <h3 class="mt-3">Your cart is empty</h3>
        <p class="text-muted">Browse our products and add items to your cart.</p>
        <a href="index.html" class="btn btn-primary-custom mt-2">
          <i class="bi bi-shop me-2"></i>Continue Shopping
        </a>
      </div>`;
        return;
    }

    const total = getCartTotal();

    let itemsHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="row align-items-center">
        <div class="col-3 col-md-2 text-center">
          <img src="${item.image}" alt="${item.title}" class="img-fluid" />
        </div>
        <div class="col-9 col-md-4">
          <a href="product.html?id=${item.id}" class="text-decoration-none text-dark">
            <h6 class="mb-1">${item.title}</h6>
          </a>
          <small class="text-muted">$${item.price.toFixed(2)}</small>
        </div>
        <div class="col-6 col-md-3 mt-3 mt-md-0">
          <div class="input-group input-group-sm">
            <button class="btn btn-outline-secondary qty-minus">-</button>
            <input type="text" class="form-control text-center" value="${item.quantity}" readonly />
            <button class="btn btn-outline-secondary qty-plus">+</button>
          </div>
        </div>
        <div class="col-4 col-md-2 mt-3 mt-md-0 text-end">
          <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
        </div>
        <div class="col-2 col-md-1 mt-3 mt-md-0 text-end">
          <button class="btn btn-sm btn-outline-danger btn-remove" title="Remove">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

    container.innerHTML = `
    <div class="row">
      <div class="col-lg-8">
        ${itemsHTML}
        <button id="clearCartBtn" class="btn btn-outline-danger mt-2">
          <i class="bi bi-x-circle me-1"></i>Clear Cart
        </button>
      </div>
      <div class="col-lg-4 mt-4 mt-lg-0">
        <div class="cart-item">
          <h5 class="fw-bold mb-3">Order Summary</h5>
          <div class="d-flex justify-content-between mb-2">
            <span>Subtotal</span><span>$${total.toFixed(2)}</span>
          </div>
          <div class="d-flex justify-content-between mb-2">
            <span>Shipping</span><span class="text-success">Free</span>
          </div>
          <hr />
          <div class="d-flex justify-content-between mb-3">
            <strong>Total</strong>
            <strong class="text-primary">$${total.toFixed(2)}</strong>
          </div>
          <button id="checkoutBtn" class="btn btn-primary-custom w-100">
            <i class="bi bi-credit-card me-2"></i>Checkout
          </button>
          <a href="index.html" class="btn btn-link w-100 mt-2 text-decoration-none">Continue Shopping</a>
        </div>
      </div>
    </div>
  `;

    bindCartEvents();
}

function bindCartEvents() {
    document.querySelectorAll('.cart-item').forEach(row => {
        const id = parseInt(row.dataset.id);
        row.querySelector('.qty-minus').addEventListener('click', () => {
            const item = getCart().find(i => i.id === id);
            if (item && item.quantity > 1) {
                updateQuantity(id, item.quantity - 1);
                renderCart();
            }
        });
        row.querySelector('.qty-plus').addEventListener('click', () => {
            const item = getCart().find(i => i.id === id);
            if (item) {
                updateQuantity(id, item.quantity + 1);
                renderCart();
            }
        });
        row.querySelector('.btn-remove').addEventListener('click', () => {
            removeFromCart(id);
            renderCart();
        });
    });

    document.getElementById('clearCartBtn').addEventListener('click', () => {
        if (confirm('Clear all items from cart?')) {
            clearCart();
            renderCart();
        }
    });

    document.getElementById('checkoutBtn').addEventListener('click', () => {
        showToast('Checkout successful! (Demo)', 'success');
        clearCart();
        setTimeout(renderCart, 1500);
    });
}

document.addEventListener('DOMContentLoaded', renderCart);