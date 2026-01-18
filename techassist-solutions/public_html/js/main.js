function goToCategory(cat) {
  window.location.href = `products.html?category=${cat}`;
}

function viewProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

function searchProduct() {
  const q = document.getElementById("searchInput").value;
  window.location.href = `products.html?search=${q}`;
}

function login() {
  window.location.href = "login.html";
}

function openCart() {
  window.location.href = "cart.html";
}
