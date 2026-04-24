/* =====================================================
   PRODUCT.JS — Fetch & render product details
===================================================== */

function getProductId() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

async function loadProduct() {
  const id = getProductId();
  const loader = document.getElementById('loader');
  const errorBox = document.getElementById('errorMsg');
  const container = document.getElementById('productDetail');

  if (!id) {
    errorBox.textContent = 'No product selected.';
    errorBox.classList.remove('d-none');
    loader.style.display = 'none';
    return;
  }

  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!res.ok) throw new Error('Not found');
    const p = await res.json();
    renderProduct(p);
  } catch {
    errorBox.textContent = '⚠️ Failed to load product details.';
    errorBox.classList.remove('d-none');
  } finally {
    loader.style.display = 'none';
  }
}

function renderProduct(p) {
  const container = document.getElementById('productDetail');
  container.innerHTML = `
    <div class="row g-4">
      <div class="col-md-5">
        <div class="detail-img-wrapper">
          <img src="${p.image}" alt="${p.title}" class="img-fluid" />
        </div>
      </div>
      <div class="col-md-7">
        <span class="badge bg-secondary text-uppercase mb-2">${p.category}</span>
        <h2 class="fw-bold">${p.title}</h2>
        <p class="text-warning mb-2">
          <i class="bi bi-star-fill"></i>
          ${p.rating?.rate || 'N/A'} (${p.rating?.count || 0} reviews)
        </p>
        <h3 class="text-primary my-3">$${p.price.toFixed(2)}</h3>
        <p class="text-muted">${p.description}</p>

        <div class="d-flex align-items-center my-3">
          <label class="me-3 fw-semibold">Quantity:</label>
          <div class="input-group" style="max-width: 140px;">
            <button class="btn btn-outline-secondary" id="qtyMinus">-</button>
            <input type="text" class="form-control text-center" id="qtyInput" value="1" readonly />
            <button class="btn btn-outline-secondary" id="qtyPlus">+</button>
          </div>
        </div>

        <div class="d-flex gap-2 flex-wrap">
          <button id="addBtn" class="btn btn-primary-custom px-4">
            <i class="bi bi-cart-plus me-1"></i>Add to Cart
          </button>
          <button id="buyBtn" class="btn btn-success px-4">
            <i class="bi bi-lightning-fill me-1"></i>Buy Now
          </button>
        </div>
      </div>
    </div>
  `;

  // Quantity controls
  const qtyInput = document.getElementById('qtyInput');
  document.getElementById('qtyMinus').addEventListener('click', () => {
    let q = parseInt(qtyInput.value);
    if (q > 1) qtyInput.value = q - 1;
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    qtyInput.value = parseInt(qtyInput.value) + 1;
  });

  document.getElementById('addBtn').addEventListener('click', () => {
    addToCart(p, parseInt(qtyInput.value));
  });

  document.getElementById('buyBtn').addEventListener('click', () => {
    addToCart(p, parseInt(qtyInput.value));
    setTimeout(() => window.location.href = 'cart.html', 500);
  });
}

document.addEventListener('DOMContentLoaded', loadProduct);