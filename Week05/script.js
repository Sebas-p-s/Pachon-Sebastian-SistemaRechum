import { records } from './data.js';

const output = document.getElementById('output');


// flatMap
const allEmployees = records.flatMap(record =>
  record.employees.map(emp => ({
    ...emp,
    department: record.department
  }))
);


// total salarios (reduce)
const totalSalary = allEmployees.reduce((acc, emp) => acc + emp.salary, 0);


// top salarios (toSorted)
const topEmployees = allEmployees
  .toSorted((a, b) => b.salary - a.salary)
  .slice(0, 3);


// agrupar por departamento 
const groupByDept = allEmployees.reduce((acc, emp) => {
  acc[emp.department] = acc[emp.department] ?? [];
  acc[emp.department].push(emp);
  return acc;
}, {});


// último salario alto (findLast)
const lastHighSalary = allEmployees.findLast(emp => emp.salary > 3000);


// usar with() (inmutable)
const updatedEmployees = allEmployees.with(0, {
  ...allEmployees[0],
  salary: 9999
});


// rango con Array.from()
const months = Array.from({ length: 12 }, (_, i) => i + 1);


// Render
output.innerHTML = `
<h2>Total salarios: ${totalSalary}</h2>

<h3>Top empleados:</h3>
${topEmployees.map(e => `<p>${e.name} - ${e.salary}</p>`).join('')}

<h3>Último salario alto:</h3>
<p>${lastHighSalary?.name ?? 'N/A'}</p>

<h3>Meses:</h3>
<p>${months.join(', ')}</p>
`;