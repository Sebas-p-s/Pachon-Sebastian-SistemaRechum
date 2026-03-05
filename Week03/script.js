// ============================
// Clase Base: Empleado
// ============================
class Employee {
  #id;
  #name;
  #active;
  #department;
  #dateCreated;

  constructor(name, department) {
    this.#id = Date.now(); // ID único
    this.#name = name;
    this.#active = true;   // Por defecto activo
    this.#department = department;
    this.#dateCreated = new Date().toISOString();
  }

  // Getters
  get id() { return this.#id; }
  get name() { return this.#name; }
  get isActive() { return this.#active; }
  get department() { return this.#department; }
  get dateCreated() { return this.#dateCreated; }

  // Setter con validación
  set department(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error('Departamento inválido');
    }
    this.#department = value;
  }

  // Métodos de estado
  activate() { this.#active = true; }
  deactivate() { this.#active = false; }

  // Método abstracto que debe sobrescribirse
  getInfo() {
    throw new Error('Método getInfo() debe ser implementado');
  }

  // Obtener tipo
  getType() {
    return this.constructor.name;
  }
}

// ============================
// Clases Derivadas: Tipos de Empleado
// ============================
class FullTime extends Employee {
  #salary;
  constructor(name, department, salary) {
    super(name, department);
    this.#salary = salary;
  }

  get salary() { return this.#salary; }
  set salary(value) {
    if (typeof value !== 'number' || value <= 0) {
      throw new Error('Salario inválido');
    }
    this.#salary = value;
  }

  getInfo() {
    return `Empleado a tiempo completo: ${this.name}, Departamento: ${this.department}, Salario: $${this.salary}`;
  }
}

class PartTime extends Employee {
  #hourlyRate;
  constructor(name, department, hourlyRate) {
    super(name, department);
    this.#hourlyRate = hourlyRate;
  }

  get hourlyRate() { return this.#hourlyRate; }
  set hourlyRate(value) {
    if (typeof value !== 'number' || value <= 0) {
      throw new Error('Tarifa por hora inválida');
    }
    this.#hourlyRate = value;
  }

  getInfo() {
    return `Empleado a medio tiempo: ${this.name}, Departamento: ${this.department}, Tarifa/hora: $${this.hourlyRate}`;
  }
}

class Intern extends Employee {
  #mentor;
  constructor(name, department, mentor) {
    super(name, department);
    this.#mentor = mentor;
  }

  get mentor() { return this.#mentor; }
  set mentor(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error('Mentor inválido');
    }
    this.#mentor = value;
  }

  getInfo() {
    return `Practicante: ${this.name}, Departamento: ${this.department}, Mentor: ${this.mentor}`;
  }
}

// ============================
// Clase Persona: Usuarios del sistema
// ============================
class Person {
  #id;
  #name;
  #email;
  #registrationDate;

  constructor(name, email) {
    this.#id = Date.now();
    this.#name = name;
    this.email = email; // usa setter para validación
    this.#registrationDate = new Date().toISOString();
  }

  get id() { return this.#id; }
  get name() { return this.#name; }
  get email() { return this.#email; }
  get registrationDate() { return this.#registrationDate; }

  set email(value) {
    if (!value.includes('@')) throw new Error('Email inválido');
    this.#email = value;
  }
}

// ============================
// Clases de Roles
// ============================
class Admin extends Person {
  resetPassword(user) {
    console.log(`Se ha reiniciado la contraseña de ${user.name}`);
  }
}

class HRManager extends Person {
  promote(employee) {
    console.log(`${employee.name} ha sido promovido!`);
  }
}

// ============================
// Sistema Principal: HRSystem
// ============================
class HRSystem {
  #employees = [];
  #users = [];
  #transactions = [];

  // Bloque estático
  static {
    this.VERSION = '1.0.0';
    this.MAX_EMPLOYEES = 500;
  }

  // CRUD de empleados
  addEmployee(employee) {
    if (this.#employees.length >= HRSystem.MAX_EMPLOYEES) {
      throw new Error('Máximo de empleados alcanzado');
    }
    this.#employees = [...this.#employees, employee]; // inmutable
  }

  removeEmployee(id) {
    this.#employees = this.#employees.filter(emp => emp.id !== id);
  }

  findEmployee(id) {
    return this.#employees.find(emp => emp.id === id) || null;
  }

  // Búsqueda y filtrado
  searchByName(query) {
    return this.#employees.filter(emp => emp.name.toLowerCase().includes(query.toLowerCase()));
  }

  filterByType(type) {
    return this.#employees.filter(emp => emp.getType() === type);
  }

  // Estadísticas
  getStats() {
    const total = this.#employees.length;
    const active = this.#employees.filter(emp => emp.isActive).length;
    const byType = this.#employees.reduce((acc, emp) => {
      acc[emp.getType()] = (acc[emp.getType()] ?? 0) + 1;
      return acc;
    }, {});
    return { total, active, byType };
  }

  // Obtener todos los empleados
  getAllEmployees() {
    return [...this.#employees];
  }
}

// ============================
// EJEMPLO DE USO
// ============================

// Crear sistema
const hrSystem = new HRSystem();

// Crear empleados
const emp1 = new FullTime('Ana', 'Finanzas', 50000);
const emp2 = new PartTime('Luis', 'Marketing', 25);
const emp3 = new Intern('Sara', 'RRHH', 'Ana');

// Agregar empleados al sistema
hrSystem.addEmployee(emp1);
hrSystem.addEmployee(emp2);
hrSystem.addEmployee(emp3);

// Crear usuarios
const admin1 = new Admin('Carlos', 'carlos@empresa.com');
const hrManager1 = new HRManager('Laura', 'laura@empresa.com');

// Ejemplo de operaciones
console.log(hrSystem.getStats());
console.log(emp1.getInfo());
console.log(emp3.getInfo());
admin1.resetPassword(emp2);
hrManager1.promote(emp1);