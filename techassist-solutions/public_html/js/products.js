// products.js
let selectedProduct = null;

function renderProducts(filteredProducts = products) {
  const list = document.getElementById("productList");
  if (!list) return;
  list.innerHTML = "";
  filteredProducts.forEach(p => {
    const col = document.createElement('div');
    col.className = 'col-md-3';
    col.innerHTML = `
      <div class="product-card" onclick="openModal(${p.id})">
        <img src="${p.img}">
        <h6>${p.name}</h6>
        <p class="desc">${p.desc}</p>
        <div class="price">₱${p.price.toLocaleString()}</div>
      </div>
    `;
    list.appendChild(col);
  });
}

function renderSection(category, containerId) {
  const list = document.getElementById(containerId);
  if (!list) return;
  const filtered = products.filter(p => p.category === category);
  filtered.forEach(p => {
    const col = document.createElement('div');
    col.className = 'col-md-4';
    col.innerHTML = `
      <div class="product-card">
        <img src="${p.img}">
        <h6>${p.name}</h6>
        <p>No reviews</p>
        <strong>₱${p.price.toLocaleString()}</strong>
        ${category === 'Laptops' ? `<button onclick="addToCart(${p.id}); event.stopPropagation();">Buy Now</button>` : `<button onclick="openModal(${p.id}); event.stopPropagation();">View Product</button>`}
      </div>
    `;
    list.appendChild(col);
  });
}

function openModal(id) {
  selectedProduct = products.find(p => p.id === id);
  document.getElementById("modalImg").src = selectedProduct.img;
  document.getElementById("modalName").innerText = selectedProduct.name;
  document.getElementById("modalDesc").innerText = selectedProduct.desc;
  document.getElementById("modalPrice").innerText = "₱" + selectedProduct.price.toLocaleString();
  document.getElementById("productModal").style.display = "block";
}

function closeModal() {
  document.getElementById("productModal").style.display = "none";
}

function modalAddToCart() {
  addToCart(selectedProduct.id);
  closeModal();
}

// Filters
function applyFilters() {
  const category = document.getElementById("categorySelect").value;
  const minPrice = parseInt(document.getElementById("minPrice").value) || 0;
  const maxPrice = parseInt(document.getElementById("maxPrice").value) || Infinity;
  const sort = document.getElementById("sortSelect").value;
  const searchQuery = new URLSearchParams(window.location.search).get('search') || '';

  let filtered = products.filter(p => 
    (category === 'All Categories' || p.category === category) &&
    p.price >= minPrice && p.price <= maxPrice &&
    (searchQuery === '' || p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (sort === 'Price: Low to High') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'Price: High to Low') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'A-Z') filtered.sort((a, b) => a.name.localeCompare(b.name));

  renderProducts(filtered);
}

// Init filters on load
window.addEventListener('load', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category');
  if (initialCategory) {
    document.getElementById("categorySelect").value = initialCategory;
  }
  applyFilters();
});