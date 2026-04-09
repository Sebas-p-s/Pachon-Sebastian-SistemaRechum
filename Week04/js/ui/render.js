import { getItems } from '../services/manager.js';

export const render = () => {
  const container = document.getElementById('list');

  const items = getItems();

  container.innerHTML = items.map(({ id, name, role, salary }) => `
    <div>
      <p>${name} - ${role} - $${salary}</p>
      <button onclick="deleteItem(${id})">Eliminar</button>
    </div>
  `).join('');
};