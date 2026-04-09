import { createItem, deleteItem, getItems } from './services/manager.js';
import { render } from './ui/render.js';

window.deleteItem = id => {
  deleteItem(id);
  render();
};

document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const role = document.getElementById('role').value;
  const salary = Number(document.getElementById('salary').value);

  createItem({ name, role, salary });
  render();
});

document.getElementById('reportBtn').addEventListener('click', async () => {
  try {
    const { generateReport } = await import('./features/reports.js');

    const report = generateReport(getItems());

    alert(`Total: ${report.total} | Salarios: ${report.totalSalary}`);
  } catch (error) {
    console.error('Error cargando reportes', error);
  }
});

render();