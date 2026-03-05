// ====== ESTADO ======

let employees = loadItems();


// ====== LOCAL STORAGE ======

function loadItems() {
  const data = localStorage.getItem("employees");
  return data ? JSON.parse(data) : [];
}

function saveItems(items) {
  localStorage.setItem("employees", JSON.stringify(items));
}


// ====== CREAR EMPLEADO ======

function createItem(itemData) {

  const newItem = {
    id: Date.now(),
    active: true,
    createdAt: new Date().toISOString(),
    ...itemData
  };

  employees = [...employees, newItem]; // spread

  saveItems(employees);

  render();
}


// ====== ELIMINAR ======

function deleteItem(id) {

  employees = employees.filter(emp => emp.id !== id);

  saveItems(employees);

  render();
}


// ====== ACTIVAR / DESACTIVAR ======

function toggleItemActive(id) {

  employees = employees.map(emp =>
    emp.id === id
      ? { ...emp, active: !emp.active }
      : emp
  );

  saveItems(employees);

  render();
}


// ====== ESTADISTICAS ======

function getStats(items) {

  const stats = items.reduce((acc, item) => {

    acc.total++;

    if (item.active) {
      acc.active++;
    } else {
      acc.inactive++;
    }

    return acc;

  }, {
    total: 0,
    active: 0,
    inactive: 0
  });

  return stats;
}


// ====== RENDER EMPLEADO ======

function renderItem(emp) {

  return `
  
  <div class="employee ${emp.active ? "" : "inactive"}">

    <h3>${emp.name}</h3>

    <p>Departamento: ${emp.department}</p>

    <p>Prioridad: ${emp.priority}</p>

    <button onclick="toggleItemActive(${emp.id})">
      ${emp.active ? "Desactivar" : "Activar"}
    </button>

    <button onclick="deleteItem(${emp.id})">
      Eliminar
    </button>

  </div>
  
  `;
}


// ====== RENDER LISTA ======

function renderItems(items) {

  const html = items.map(renderItem).join("");

  document.getElementById("list").innerHTML = html;

}


// ====== RENDER STATS ======

function renderStats(stats) {

  const html = `
  
  <p>Total: ${stats.total}</p>
  <p>Activos: ${stats.active}</p>
  <p>Inactivos: ${stats.inactive}</p>

  `;

  document.getElementById("stats").innerHTML = html;
}


// ====== RENDER GENERAL ======

function render() {

  renderItems(employees);

  const stats = getStats(employees);

  renderStats(stats);

}


// ====== FORMULARIO ======

document
  .getElementById("employeeForm")
  .addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const department = document.getElementById("department").value;

    const priority = document.getElementById("priority").value;


    createItem({
      name,
      department,
      priority
    });

    e.target.reset();

});


// ====== PRIMER RENDER ======

render();