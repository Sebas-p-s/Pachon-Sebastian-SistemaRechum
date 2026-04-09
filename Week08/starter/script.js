
// GENERADOR DE EMPLEADOS 

function* employeeGenerator(total) {
  const roles = ['Developer', 'Designer', 'Manager', 'HR'];
  const departments = ['IT', 'Design', 'HR', 'Finance'];

  for (let i = 1; i <= total; i++) {
    yield {
      id: i,
      name: `Empleado ${i}`,
      role: roles[i % roles.length],
      department: departments[i % departments.length],
      salary: 1000 + (i * 50)
    };
  }
}

// CLASE PAGINADOR

class Paginator {
  constructor(generatorFn, totalItems, itemsPerPage = 5) {
    this.generatorFn = generatorFn;
    this.totalItems = totalItems;
    this.itemsPerPage = itemsPerPage;
    this.currentPageNumber = 1;
  }

  get totalPages() {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }

  *getPage(page) {
    const start = (page - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;

    const iterator = this.generatorFn(this.totalItems);

    let index = 0;

    for (const item of iterator) {
      if (index >= start && index < end) {
        yield item;
      }
      index++;
      if (index >= end) break;
    }
  }

  next() {
    if (this.currentPageNumber < this.totalPages) {
      this.currentPageNumber++;
    }
  }

  previous() {
    if (this.currentPageNumber > 1) {
      this.currentPageNumber--;
    }
  }

  setItemsPerPage(value) {
    this.itemsPerPage = value;
    this.currentPageNumber = 1;
  }
}

// INSTANCIA

const TOTAL_EMPLOYEES = 50;

const paginator = new Paginator(
  employeeGenerator,
  TOTAL_EMPLOYEES,
  5
);


// RENDER

const container = document.getElementById('app');
const pageInfo = document.getElementById('page-info');
const perPageSelect = document.getElementById('per-page');

function render() {
  const items = [...paginator.getPage(paginator.currentPageNumber)];

  container.innerHTML = items.map(emp => `
    <div class="card">
      <h3>${emp.name}</h3>
      <p><strong>Rol:</strong> ${emp.role}</p>
      <p><strong>Departamento:</strong> ${emp.department}</p>
      <p><strong>Salario:</strong> $${emp.salary}</p>
    </div>
  `).join('');

  pageInfo.textContent = `Página ${paginator.currentPageNumber} de ${paginator.totalPages}`;
}

// EVENTOS

document.getElementById('next').addEventListener('click', () => {
  paginator.next();
  render();
});

document.getElementById('prev').addEventListener('click', () => {
  paginator.previous();
  render();
});

perPageSelect.addEventListener('change', (e) => {
  paginator.setItemsPerPage(Number(e.target.value));
  render();
});

// INIT

render();