// auth.js - Enhanced
function signup(event) {
  if (event) event.preventDefault();
  
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  
  const users = JSON.parse(localStorage.getItem("users")) || [];
  
  // Check if user already exists
  if (users.find(u => u.email === email)) {
    alert("Email already registered!");
    return;
  }
  
  users.push({name, email, password, role: "user", points: 0});
  localStorage.setItem("users", JSON.stringify(users));
  alert("Account created successfully! Please login.");
  
  closeSignupModal();
  openLoginModal();
}

function login(event) {
  if (event) event.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    alert("Invalid email or password");
    return;
  }
  
  localStorage.setItem("currentUser", JSON.stringify(user));
  alert("Login successful!");
  location.reload();
}

function logout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("currentUser");
    location.reload();
  }
}

function currentUser() {
  return JSON.parse(localStorage.getItem("currentUser"));
}