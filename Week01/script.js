// ======================
// Datos del sistema
// ======================

const sistemaRechumData = {

name: "Sistema Rechum",

description: "Sistema de gestión de recursos humanos",

identifier: "SYS-RRHH",

location:{
department:"Recursos Humanos",
floor:3
},

features:[
{ name:"Gestión empleados", level:90 },
{ name:"Control asistencia", level:80 },
{ name:"Gestión contratos", level:85 }
],

stats:{
employees:120,
active:110,
rating:4.6
}

};


// ======================
// Destructuring
// ======================

const {name,description,identifier,features,stats} = sistemaRechumData;


// ======================
// Calcular promedio
// ======================

const levels = features.map(f => f.level);

const average =
levels.reduce((acc,val)=> acc + val ,0) / levels.length;


// ======================
// Mostrar características
// ======================

let showFeatures = true;


// ======================
// Render
// ======================

const render = () => {

const featuresHTML = showFeatures
? features.map(f => `<li>${f.name} - ${f.level}%</li>`).join("")
: "";

const html = `

<h1>${name}</h1>

<p>${description}</p>

<span>ID: ${identifier}</span>

<h3>Características</h3>

<ul>
${featuresHTML}
</ul>

<h3>Estadísticas</h3>

<p>Empleados: ${stats.employees}</p>
<p>Activos: ${stats.active}</p>
<p>Rating: ${stats.rating}</p>
<p>Promedio características: ${average.toFixed(1)}%</p>

`;

document.getElementById("app").innerHTML = html;

};

render();


// ======================
// Botón cambiar tema
// ======================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

showToast("Tema cambiado");

});


// ======================
// Botón copiar
// ======================

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", () => {

const text = `
${name}
${description}
ID: ${identifier}
`;

navigator.clipboard.writeText(text);

showToast("Información copiada");

});


// ======================
// Mostrar / ocultar features
// ======================

const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {

showFeatures = !showFeatures;

render();

showToast("Sección actualizada");

});


// ======================
// Toast
// ======================

const showToast = (message) => {

const toast = document.getElementById("toast");

toast.textContent = message;

setTimeout(()=>{

toast.textContent = "";

},2000);

};