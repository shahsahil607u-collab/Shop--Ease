/* =====================================================
   APP.JS — Home page: fetch, filter, search, sort
===================================================== */

let allProducts = [];

async function fetchProducts() {
  const loader = document.getElementById('loader');
  const errorBox = document.getElementById('errorMsg');
  try {
    const [prodRes, catRes] = await Promise.all([
      fetch('https://fakestoreapi.com/products'),
      fetch('https://fakestoreapi.com/products/categories')
    ]);
    if (!prodRes.ok || !catRes.ok) throw new Error('Failed fetching data');

    allProducts = await prodRes.json();
    const categories = await catRes.json();

    populateCategories(categories);
    renderProducts(allProducts);
  } catch (err) {
    errorBox.textContent = '⚠️ Failed to load products. Please try again later.';
    errorBox.classList.remove('d-none');
  } finally {
    loader.style.display = 'none';
  }
}

function populateCategories(categories) {
  const select = document.getElementById('categoryFilter');
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    select.appendChild(opt);
  });
}

function renderProducts(products) {
  const container = document.getElementById('productContainer');
  container.innerHTML = '';

  if (products.length === 0) {
    container.innerHTML = `
      <p class="text-center text-muted mt-5">
        <i class="bi bi-emoji-frown me-2"></i>No products found.
      </p>`;
    return;
  }

  products.forEach(p => {
    const col = document.createElement('div');
    col.className = 'col-sm-6 col-md-4 col-lg-3 mb-4 fade-in';
    col.innerHTML = `
      <div class="card product-card h-100">
        <a href="product.html?id=${p.id}">
          <img src="${p.image}" alt="${p.title}" class="card-img-top" />
        </a>
        <div class="card-body d-flex flex-column">
          <h6 class="product-title text-dark">${p.title}</h6>
          <p class="text-muted small mb-2">
            <i class="bi bi-star-fill text-warning"></i>
            ${p.rating?.rate || 'N/A'} (${p.rating?.count || 0})
          </p>
          <p class="product-price mb-3">$${p.price.toFixed(2)}</p>
          <div class="mt-auto d-grid gap-2">
            <a href="product.html?id=${p.id}" class="btn btn-outline-primary btn-sm">View Details</a>
            <button class="btn btn-primary-custom btn-sm" data-id="${p.id}">
              <i class="bi bi-cart-plus me-1"></i>Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
    // Add-to-cart click handler
    col.querySelector('button[data-id]').addEventListener('click', () => {
      addToCart(p, 1);
    });
    container.appendChild(col);
  });
}

function applyFilters() {
  const search = document.getElementById('searchInput').value.toLowerCase().trim();
  const category = document.getElementById('categoryFilter').value;
  const sort = document.getElementById('sortFilter').value;

  let list = [...allProducts];

  if (category !== 'all') list = list.filter(p => p.category === category);
  if (search) list = list.filter(p => p.title.toLowerCase().includes(search));

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') list.sort((a, b) => b.rating.rate - a.rating.rate);

  renderProducts(list);
}

document.addEventListener('DOMContentLoaded', () => {
  fetchProducts();
  document.getElementById('searchInput').addEventListener('input', applyFilters);
  document.getElementById('categoryFilter').addEventListener('change', applyFilters);
  document.getElementById('sortFilter').addEventListener('change', applyFilters);
});