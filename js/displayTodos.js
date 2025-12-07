// js/displayTodos.js
export function displayTodos(container, data = []) {
  // container: DOM element where todos will be appended
  container.innerHTML = '';
  const list = document.createElement('div');
  list.className = 'todo-list';

  data.forEach(todo => {
    const item = document.createElement('div');
    item.className = 'todo' + (todo.completed ? ' completed' : '');
    const left = document.createElement('div');
    left.innerHTML = `<strong>#${todo.id}</strong> ${todo.title}`;
    const right = document.createElement('div');
    right.className = 'right';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.disabled = true; // read-only: from API
    right.appendChild(checkbox);
    item.appendChild(left);
    item.appendChild(right);
    list.appendChild(item);
  });

  container.appendChild(list);
}
