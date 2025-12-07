// js/navbar.js
export function createNavbar() {
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  const brand = document.createElement('div');
  brand.className = 'brand';
  brand.textContent = 'ModularTodos';

  const links = document.createElement('div');
  links.className = 'links';

  const home = document.createElement('a');
  home.href = './index.html';
  home.textContent = 'Home';

  const signup = document.createElement('a');
  signup.href = './signup.html';
  signup.textContent = 'Signup';

  const login = document.createElement('a');
  login.href = './login.html';
  login.textContent = 'Login';

  const todos = document.createElement('a');
  todos.href = './todos.html';
  todos.textContent = 'Todos';
  todos.className = 'primary';

  links.appendChild(home);
  links.appendChild(signup);
  links.appendChild(login);
  links.appendChild(todos);

  const right = document.createElement('div');
  right.appendChild(links);

  nav.appendChild(brand);
  nav.appendChild(right);
  return nav;
}
