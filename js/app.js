// --- EJERCICIO 1: Mostrar texto ingresado ---
window.mostrarTexto = () => {
  const input = document.getElementById("inputTexto");
  if (!input) return console.error("No se encontró #inputTexto en el DOM");
  const valor = input.value.trim();
  if (valor === "") {
    alert("Ingrese algún texto antes de mostrarlo.");
  } else {
    alert(valor);
  }
};


document.addEventListener("DOMContentLoaded", () => {
  // --- EJERCICIO 2: Agregar texto a una lista ---
  const form = document.getElementById("form");
  const textoInput = document.getElementById("texto");
  const lista = document.getElementById("lista");

  if (form && textoInput && lista) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const valor = textoInput.value.trim();
      if (valor === "") {
        alert("No puedes agregar un texto vacío.");
        return;
      }
      const li = document.createElement("li");
      li.textContent = valor;
      lista.appendChild(li);
      textoInput.value = "";
      textoInput.focus();
    });
  } else {
    if (!form) console.warn("No se encontró #form (Ejercicio 2).");
    if (!textoInput) console.warn("No se encontró #texto (Ejercicio 2).");
    if (!lista) console.warn("No se encontró #lista (Ejercicio 2).");
  }

  // --- EJERCICIO 3: Sumar dos números ---
  const form2 = document.getElementById("form2");
  const num1 = document.getElementById("num1");
  const num2 = document.getElementById("num2");
  const resultadoP = document.getElementById("resultado");

  if (form2 && num1 && num2 && resultadoP) {
    form2.addEventListener("submit", e => {
      e.preventDefault();
      const a = parseFloat(num1.value);
      const b = parseFloat(num2.value);

      if (isNaN(a) || isNaN(b)) {
        resultadoP.textContent = "Por favor ingresa ambos números.";
        return;
      }

      const suma = (x, y) => x + y; // función flecha
      resultadoP.textContent = `Resultado: ${suma(a, b)}`;
    });
  } else {
    if (!form2) console.warn("No se encontró #form2 (Ejercicio 3).");
    if (!num1) console.warn("No se encontró #num1 (Ejercicio 3).");
    if (!num2) console.warn("No se encontró #num2 (Ejercicio 3).");
    if (!resultadoP) console.warn("No se encontró #resultado (Ejercicio 3).");
  }

  // --- VALIDACIÓN EN TIEMPO REAL (formRegistro) ---
  const formRegistro = document.getElementById("formRegistro");
  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const errorNombre = document.getElementById("errorNombre");
  const errorEmail = document.getElementById("errorEmail");
  const errorPassword = document.getElementById("errorPassword");
  const usuariosCont = document.getElementById("usuarios");

  // Funciones flecha para validaciones simples
  const validarNoVacio = valor => valor.trim() !== "";
  const validarEmailBasico = em => /\S+@\S+\.\S+/.test(em);

  // Validación en tiempo real (si existen los campos)
  if (nombre && errorNombre) {
    nombre.addEventListener("input", () => {
      errorNombre.textContent = validarNoVacio(nombre.value) ? "" : "El nombre no puede estar vacío";
    });
  }
  if (email && errorEmail) {
    email.addEventListener("input", () => {
      if (!validarNoVacio(email.value)) {
        errorEmail.textContent = "El email no puede estar vacío";
      } else if (!validarEmailBasico(email.value)) {
        errorEmail.textContent = "Formato de email inválido";
      } else {
        errorEmail.textContent = "";
      }
    });
  }
  if (password && errorPassword) {
    password.addEventListener("input", () => {
      errorPassword.textContent = password.value.length >= 6 ? "" : "La contraseña debe tener al menos 6 caracteres";
    });
  }

  // Manejo del submit del formulario de registro
  if (formRegistro && nombre && email && password && usuariosCont) {
    formRegistro.addEventListener("submit", e => {
      e.preventDefault();

      //  errores
      errorNombre.textContent = "";
      errorEmail.textContent = "";
      errorPassword.textContent = "";

      let valido = true;

      if (!validarNoVacio(nombre.value)) {
        errorNombre.textContent = "El nombre no puede estar vacío";
        valido = false;
      }
      if (!validarNoVacio(email.value) || !validarEmailBasico(email.value)) {
        errorEmail.textContent = !validarNoVacio(email.value) ? "El email no puede estar vacío" : "Formato de email inválido";
        valido = false;
      }
      if (password.value.length < 6) {
        errorPassword.textContent = "La contraseña debe tener al menos 6 caracteres";
        valido = false;
      }

      if (!valido) return;

      // Crear elemento usuario y agregar
      const p = document.createElement("p");
      p.textContent = `Nombre: ${nombre.value}, Email: ${email.value}`;
      usuariosCont.appendChild(p);

      formRegistro.reset();
    });
  } else {
    if (!formRegistro) console.warn("No se encontró #formRegistro (Validación).");
  }

}); 
// EJERCICIO EXTRA: Convertir texto a MAYÚSCULAS
window.convertirMayus = () => {
  const texto = document.getElementById("mayusTexto").value.trim();
  const salida = document.getElementById("resultadoMayus");

  const convertir = t => t.toUpperCase(); // función flecha

  if (texto === "") {
    salida.textContent = "Ingrese un texto válido.";
    return;
  }

  salida.textContent = convertir(texto);
};
