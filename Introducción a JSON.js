// Declaración del objeto JSON literal
let datos = {
  nombre: "Denis Espinosa",
  edad: 37,
  telefono: {
    telefono1: 1234,
    telefono2: 5678
  }
};

// Función para mostrar resultados en la página y consola
function mostrarResultado(texto) {
    const output = document.getElementById('output');
    output.textContent += texto + '\n';
    console.log(texto);
}

// Limpiar resultados
function limpiarResultados() {
    document.getElementById('output').textContent = '';
}

// Función para mostrar valores JSON en inputs (al cargar)
function mostrarEnInputs() {
    // Verificar que los elementos existan (manejo de errores)
    let cajaNombre = document.getElementById("cajaNombre");
    let cajaEdad = document.getElementById("cajaEdad");
    let cajaTelefono1 = document.getElementById("cajaTelefono1");
    let cajaTelefono2 = document.getElementById("cajaTelefono2");

    if (cajaNombre && cajaEdad && cajaTelefono1 && cajaTelefono2) {
        // Acceso con notación punto
        cajaNombre.value = datos.nombre;
        cajaEdad.value = datos.edad;
        cajaTelefono1.value = datos.telefono.telefono1;
        cajaTelefono2.value = datos.telefono.telefono2;

        console.log('Valores iniciales del JSON mostrados en inputs.');
    } else {
        console.error('Error: Algunos elementos del DOM no están disponibles.');
    }
}

// Función para actualizar JSON desde inputs
function actualizarJSON() {
    limpiarResultados();
    let cajaNombre = document.getElementById("cajaNombre");
    let cajaEdad = document.getElementById("cajaEdad");
    let cajaTelefono1 = document.getElementById("cajaTelefono1");
    let cajaTelefono2 = document.getElementById("cajaTelefono2");

    if (cajaNombre && cajaEdad && cajaTelefono1 && cajaTelefono2) {
        // Actualización dinámica del JSON
        datos.nombre = cajaNombre.value;
        datos.edad = parseInt(cajaEdad.value) || 0;
        datos.telefono.telefono1 = parseInt(cajaTelefono1.value) || 0;
        datos.telefono.telefono2 = parseInt(cajaTelefono2.value) || 0;

        mostrarResultado('JSON actualizado desde inputs.');
        console.log('JSON actualizado:', datos);
    } else {
        mostrarResultado('Error: No se pudieron actualizar los datos.');
        console.error('Error: Elementos del DOM no encontrados.');
    }
}

// Función para mostrar JSON completo
function mostrarJSON() {
    limpiarResultados();
    // Imprimir objeto completo en consola
    console.log('Objeto JSON completo:', datos);

    // Mostrar en página (formateado)
    let resultado = 'Objeto JSON completo:\n';
    resultado += JSON.stringify(datos, null, 2); // Formateado con indentación
    mostrarResultado(resultado);
}

// Ejecutar después de que el DOM cargue (evita errores de elementos null)
document.addEventListener('DOMContentLoaded', function() {
    mostrarEnInputs(); // Mostrar valores iniciales al cargar
});