// js/todos.js
import { createNavbar } from './navbar.js';
import { createFooter } from './footer.js';
import { displayTodos } from './displayTodos.js';

const ROOT = document.getElementById('root');

function ensureAuth() {
  const session = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
  if (!session) {
    // Not logged in -> redirect to login
    window.location.href = '/login.html';
    return null;
  }
  return session;
}

const user = ensureAuth();
if (!user) {
  // redirect already done
} else {
  const container = document.createElement('div');
  container.className = 'container';

  const nav = createNavbar();
  container.appendChild(nav);

  const main = document.createElement('main');
  const header = document.createElement('div');
  header.className = 'header';
  header.innerHTML = `<h2>${user.name}'s Todos</h2>
    <div>
      <button id="logoutBtn" class="secondary">Logout</button>
    </div>`;

  main.appendChild(header);

  const meta = document.createElement('p');
  meta.className = 'meta';
  meta.textContent = 'Todos loaded from jsonplaceholder.typicode.com.';

  main.appendChild(meta);

  const todosContainer = document.createElement('div');
  todosContainer.id = 'todosContainer';
  main.appendChild(todosContainer);

  container.appendChild(main);
  container.appendChild(createFooter());
  ROOT.appendChild(container);

  // logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('loggedInUser');
    window.location.href = '/login.html';
  });

  // Fetch todos and render using displayTodos
  fetch('https://jsonplaceholder.typicode.com/todos?_limit=30')
    .then(resp => {
      if (!resp.ok) throw new Error('Network response not ok');
      return resp.json();
    })
    .then(data => {
      // displayTodos expects (containerElement, data)
      displayTodos(todosContainer, data);
    })
    .catch(err => {
      todosContainer.innerHTML = `<p style="color:red">Failed to load todos: ${err.message}</p>`;
    });
}
