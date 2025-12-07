// js/index.js
import { createNavbar } from './navbar.js';
import { createFooter } from './footer.js';

const root = document.getElementById('root');
const container = document.createElement('div');
container.className = 'container';

const nav = createNavbar();
const footer = createFooter();

container.appendChild(nav);

const main = document.createElement('main');
main.innerHTML = `
  <div class="header">
    <h1>Welcome to Modular Todos</h1>
   
  </div>
  <p class="meta">This demo shows modular JavaScript with signup/login and fetching todos from a public API.</p>
`;
container.appendChild(main);
container.appendChild(footer);
root.appendChild(container);
