
// ESTRUCTURAS PRINCIPALES

// Map para empleados (id → objeto)
const employees = new Map();

// Set para emails únicos
const emails = new Set();

// WeakSet para empleados activos
const activeEmployees = new WeakSet();

// WeakMap para datos privados (ej: salario)
const privateData = new WeakMap();


// CREAR EMPLEADO
const createEmployee = ({ name, email, role }) => {
  if (emails.has(email)) {
    alert("Email ya existe");
    return;
  }

  const employee = {
    id: Date.now(),
    name,
    email,
    role,
    categories: new Set([role])
  };

  employees.set(employee.id, employee);
  emails.add(email);
  activeEmployees.add(employee);

  // guardar dato privado
  privateData.set(employee, {
    salary: Math.floor(Math.random() * 5000) + 1000
  });

  render();
};


// TOGGLE ACTIVO 
const toggleActive = (emp) => {
  if (activeEmployees.has(emp)) {
    activeEmployees.delete(emp);
  } else {
    activeEmployees.add(emp);
  }
  render();
};

// OPERACIONES CON SET 

const getByRole = (role) => {
  return [...employees.values()].filter(emp =>
    emp.categories.has(role)
  );
};

const getRoles = () => {
  return new Set(
    [...employees.values()].flatMap(emp => [...emp.categories])
  );
};

// CACHE CON WEAKMAP
const getSalary = (emp) => {
  return privateData.get(emp)?.salary;
};


// RENDER
const list = document.querySelector("#list");

const render = () => {
  list.innerHTML = "";

  employees.forEach(emp => {
    const li = document.createElement("li");

    const isActive = activeEmployees.has(emp);

    li.innerHTML = `
      ${emp.name} - ${emp.email} - ${emp.role}
      | Estado: ${isActive ? "Activo" : "Inactivo"}
      | Salario: ${getSalary(emp)}
    `;

    li.onclick = () => toggleActive(emp);

    list.appendChild(li);
  });

  console.log("Roles únicos:", [...getRoles()]);
};

// ===============================
// EVENTO BOTÓN
// ===============================
document.querySelector("#addBtn").addEventListener("click", () => {
  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const role = document.querySelector("#role").value;

  createEmployee({ name, email, role });
});