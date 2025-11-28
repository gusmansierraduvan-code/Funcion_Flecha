

// EJERCICIO 1: Mostrar texto después de un tiempo
const mostrarTextoConPromesa = () => {
    const input = document.getElementById("inputTexto").value;

    new Promise((resolve, reject) => {
        if (input.trim() === "") {
            reject("El campo está vacío");
        }

        setTimeout(() => {
            resolve(input);
        }, 1000);
    })
    .then(resultado => alert("Texto recibido: " + resultado))
    .catch(error => alert(error));
};


// EJERCICIO 2: Agregar texto a una lista SOLO si no está vacío
document.getElementById("form").addEventListener("submit", e => {
    e.preventDefault();

    const texto = document.getElementById("texto").value;
    const lista = document.getElementById("lista");

    new Promise((resolve, reject) => {
        if (texto.trim() === "") {
            reject("No puedes agregar un texto vacío");
        } else {
            resolve(texto);
        }
    })
    .then(texto => {
        const li = document.createElement("li");
        li.textContent = texto;
        lista.appendChild(li);
        document.getElementById("texto").value = "";
    })
    .catch(error => alert(error));
});


// EJERCICIO 3: Sumar dos números con promesa
document.getElementById("form2").addEventListener("submit", e => {
    e.preventDefault();

    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);

    new Promise((resolve, reject) => {
        if (isNaN(n1) || isNaN(n2)) {
            reject("Debes ingresar ambos números");
        }

        setTimeout(() => {
            resolve(n1 + n2);
        }, 1000);
    })
    .then(resultado => {
        document.getElementById("resultado").textContent = "Resultado: " + resultado;
    })
    .catch(error => {
        document.getElementById("resultado").textContent = error;
    });
});


// FORMULARIO DE VALIDACIÓN CON PROMESAS
const validarCampo = (valor, mensajeError) => {
    return new Promise((resolve, reject) => {
        if (valor.trim() === "") {
            reject(mensajeError);
        } else {
            resolve();
        }
    });
};

document.getElementById("formRegistro").addEventListener("submit", e => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const errorNombre = document.getElementById("errorNombre");
    const errorEmail = document.getElementById("errorEmail");
    const errorPassword = document.getElementById("errorPassword");

    //  errores
    errorNombre.textContent = "";
    errorEmail.textContent = "";
    errorPassword.textContent = "";

    Promise.all([
        validarCampo(nombre, "El nombre no puede estar vacío").catch(err => errorNombre.textContent = err),
        validarCampo(email, "El email no puede estar vacío").catch(err => errorEmail.textContent = err),
        validarCampo(password, "La contraseña no puede estar vacía").catch(err => errorPassword.textContent = err)
    ])
    .then(() => {
        if (!errorNombre.textContent && !errorEmail.textContent && !errorPassword.textContent) {
            const contenedor = document.getElementById("usuarios");

            const usuario = document.createElement("p");
            usuario.textContent = `Nombre: ${nombre}, Email: ${email}`;
            contenedor.appendChild(usuario);

            document.getElementById("formRegistro").reset();
        }
    });
});
// EJERCICIO EXTRA: Simular carga de datos desde un servidor
window.cargarDatos = () => {
    const salida = document.getElementById("datosCargados");

    salida.textContent = "Cargando...";

    const obtenerDatos = new Promise((resolve) => {
        setTimeout(() => {
            resolve("Datos cargados correctamente ✔️");
        }, 1500);
    });

    obtenerDatos.then(res => {
        salida.textContent = res;
    });
};