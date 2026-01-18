// cart.js - Enhanced with quantity support
function getCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  // Ensure all items have quantity property
  return cart.map(item => {
    if (typeof item === 'number') {
      return { id: item, quantity: 1 };
    }
    return item;
  });
}

function addToCart(id) {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === id);
  
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
  } else {
    cart.push({ id: id, quantity: 1 });
  }
  
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to cart");
}

function updateCartCount() {
  const cart = getCart();
  let count = 0;
  cart.forEach(item => {
    count += item.quantity || 1;
  });
  
  const el = document.getElementById("cart-count");
  if (el) el.innerText = count;
}