export default class Employee {
  constructor({ name, role, salary }) {
    this.id = Date.now();
    this.name = name;
    this.role = role;
    this.salary = salary;
    this.active = true;
  }
}