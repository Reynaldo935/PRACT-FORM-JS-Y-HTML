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

// Función para el evento onsubmit (previene recarga)
function guardar() {
    limpiarResultados();
    mostrarResultado('Función guardar() ejecutada: Procesando envío del formulario...');
    // Aquí podrías agregar lógica para guardar datos (ej: enviar a servidor)
    mostrarResultado('Envío completado sin recargar la página.');
    return false; // Previene recarga
}

// Función para onchange en el campo nombre
function cambiarNombre() {
    const nombre = document.getElementById('nombre').value;
    mostrarResultado('Evento onchange en nombre: Valor actual: ' + nombre);
}

// Función para onclick en "Visualizar Datos"
function visualizar() {
    limpiarResultados();
    mostrarResultado('Función visualizar() ejecutada: Mostrando datos del formulario...');

    const nombre = document.getElementById('nombre').value;
    const genero = document.querySelector('input[name="genero"]:checked')?.value || 'No seleccionado';
    const acepta = document.getElementById('acepta').checked ? 'Sí' : 'No';
    const opcion = document.getElementById('opcion').value;

    mostrarResultado('Nombre: ' + nombre);
    mostrarResultado('Género: ' + genero);
    mostrarResultado('Acepta términos: ' + acepta);
    mostrarResultado('Opción seleccionada: ' + opcion);
}

// Función para onclick en "Cambiar Contenido"
function cambiar() {
    limpiarResultados();
    mostrarResultado('Función cambiar() ejecutada: Cambiando contenido dinámicamente...');
    // Ejemplo: Cambiar el texto de un elemento
    document.getElementById('output').textContent = 'Contenido cambiado por el evento onclick!\n';
    console.log('Contenido cambiado.');
}

// Vinculación externa de eventos (opcional, para desacoplar)
document.addEventListener('DOMContentLoaded', function() {
    // Ejemplo: Vincular onchange externamente (además del HTML)
    document.getElementById('opcion').addEventListener('change', function() {
        mostrarResultado('Evento onchange externo en select: Opción cambiada a ' + this.value);
    });
});