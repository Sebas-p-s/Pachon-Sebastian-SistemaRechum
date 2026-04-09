const patterns = {
  name: /^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]{2,50}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\+\d{2}\s\d{3}\s\d{3}\s\d{3}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
  employeeId: /^EMP-\d{4}$/,
  position: /^[a-zA-Z\s]{3,30}$/,
  salary: /^\d+(\.\d{1,2})?$/
};

const sanitizeInput = (input) => {
  return input.replace(/[<>&"'`]/g, '');
};

const validators = {
  validateName: (value) => {
    const clean = sanitizeInput(value);
    return {
      isValid: patterns.name.test(clean),
      message: "Nombre inválido"
    };
  },

  validateEmail: (value) => {
    const clean = sanitizeInput(value);
    return {
      isValid: patterns.email.test(clean),
      message: "Email inválido"
    };
  },

  validatePhone: (value) => {
    const formatted = formatPhone(value);
    return {
      isValid: patterns.phone.test(formatted),
      message: "Formato: +57 300 123 456",
      formatted
    };
  },

  validatePassword: (value) => {
    return {
      isValid: patterns.password.test(value),
      message: "Contraseña insegura",
      strength: getPasswordStrength(value)
    };
  },

  validateEmployeeId: (value) => ({
    isValid: patterns.employeeId.test(value),
    message: "Formato: EMP-1234"
  }),

  validatePosition: (value) => ({
    isValid: patterns.position.test(value),
    message: "Cargo inválido"
  }),

  validateSalary: (value) => ({
    isValid: patterns.salary.test(value),
    message: "Salario inválido"
  })
};

const getPasswordStrength = (password) => {
  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  return score;
};

const formatPhone = (value) => {
  const cleaned = value.replace(/[^\d+]/g, '');
  return cleaned.replace(/^(\+\d{2})(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4');
};

const setFieldState = (input, isValid, message) => {
  const error = input.nextElementSibling;

  if (isValid) {
    input.classList.add('success');
    input.classList.remove('error');
    error.textContent = "";
  } else {
    input.classList.add('error');
    input.classList.remove('success');
    error.textContent = message;
  }
};

const form = document.querySelector('#form');

const fields = {
  name: document.querySelector('#name'),
  email: document.querySelector('#email'),
  phone: document.querySelector('#phone'),
  password: document.querySelector('#password'),
  confirmPassword: document.querySelector('#confirmPassword'),
  employeeId: document.querySelector('#employeeId'),
  position: document.querySelector('#position'),
  salary: document.querySelector('#salary')
};

fields.name.addEventListener('input', e => {
  const r = validators.validateName(e.target.value);
  setFieldState(e.target, r.isValid, r.message);
});

fields.email.addEventListener('input', e => {
  const r = validators.validateEmail(e.target.value);
  setFieldState(e.target, r.isValid, r.message);
});

fields.phone.addEventListener('input', e => {
  const r = validators.validatePhone(e.target.value);
  e.target.value = r.formatted || e.target.value;
  setFieldState(e.target, r.isValid, r.message);
});

fields.password.addEventListener('input', e => {
  const r = validators.validatePassword(e.target.value);
  document.querySelector('#strengthBar').value = r.strength;
  setFieldState(e.target, r.isValid, r.message);
});

fields.confirmPassword.addEventListener('input', e => {
  const valid = e.target.value === fields.password.value;
  setFieldState(e.target, valid, "No coincide");
});

fields.employeeId.addEventListener('input', e => {
  const r = validators.validateEmployeeId(e.target.value);
  setFieldState(e.target, r.isValid, r.message);
});

fields.position.addEventListener('input', e => {
  const r = validators.validatePosition(e.target.value);
  setFieldState(e.target, r.isValid, r.message);
});

fields.salary.addEventListener('input', e => {
  const r = validators.validateSalary(e.target.value);
  setFieldState(e.target, r.isValid, r.message);
});

form.addEventListener('submit', e => {
  e.preventDefault();

  alert("Formulario enviado correctamente");
  form.reset();
});