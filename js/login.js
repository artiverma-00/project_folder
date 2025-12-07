// js/login.js
import { createNavbar } from './navbar.js';
import { createFooter } from './footer.js';

const root = document.getElementById('root');
const container = document.createElement('div');
container.className = 'container';
container.appendChild(createNavbar());

const main = document.createElement('main');
main.innerHTML = `
  <h2>Login</h2>
  <form id="loginForm">
    <input required id="email" placeholder="Email" type="email" />
    <input required id="password" placeholder="Password" type="password" />
    <button type="submit">Login</button>
  </form>
  <p class="meta">No account? <a href="signup.html">Signup</a></p>
`;
container.appendChild(main);
container.appendChild(createFooter());
root.appendChild(container);

// --- Login logic using localStorage ---
const form = document.getElementById('loginForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert('Invalid credentials. Please check email or password.');
    return;
  }

  // Save session
  localStorage.setItem('loggedInUser', JSON.stringify({ email: user.email, name: user.name }));
  // Redirect to todos page
  window.location.href = '/todos.html';
});
