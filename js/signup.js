// js/signup.js
import { createNavbar } from './navbar.js';
import { createFooter } from './footer.js';

const root = document.getElementById('root');
const container = document.createElement('div');
container.className = 'container';
container.appendChild(createNavbar());

const main = document.createElement('main');
main.innerHTML = `
  <h2>Create an account</h2>
  <form id="signupForm">
    <input required id="name" placeholder="Full name" type="text" />
    <input required id="email" placeholder="Email" type="email" />
    <input required id="password" placeholder="Password" type="password" />
    <button type="submit">Signup</button>
  </form>
  <p class="meta">Already have an account? <a href="login.html">Login</a></p>
`;
container.appendChild(main);
container.appendChild(createFooter());
root.appendChild(container);

// --- Signup logic using localStorage ---
const form = document.getElementById('signupForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  // Basic validation
  if (!name || !email || !password) {
    alert('Please fill all fields');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]');

  // Check if already registered
  const exists = users.find(u => u.email === email);
  if (exists) {
    alert('An account with this email already exists. Please login.');
    window.location.href = '/login.html';
    return;
  }

  // Save user (note: passwords stored in plain text for demo only)
  users.push({ name, email, password });
  localStorage.setItem('users', JSON.stringify(users));
  alert('Signup successful. You can now login.');
  window.location.href = '/login.html';
});
