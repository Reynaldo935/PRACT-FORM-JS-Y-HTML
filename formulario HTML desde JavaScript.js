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

// Función para procesar el formulario (onsubmit)
function procesarFormulario() {
    limpiarResultados();
    mostrarResultado('Procesando formulario...');

    // Acceso a elementos con getElementById y .value
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;

    // Acceso a radios con querySelector
    let sexo = document.querySelector('input[name="sexo"]:checked')?.value || 'No seleccionado';

    // Acceso a checkbox con .checked
    let condiciones = document.getElementById("condiciones").checked;

    // Acceso a select con .options y .selectedIndex
    let lista = document.getElementById("opciones");
    let valorSeleccionado = lista.options[lista.selectedIndex].value;
    let textoSeleccionado = lista.options[lista.selectedIndex].text;

    // Imprimir en consola y página
    mostrarResultado("Nombre: " + nombre);
    mostrarResultado("Apellido: " + apellido);
    mostrarResultado("Sexo: " + sexo);
    mostrarResultado("Acepta condiciones: " + (condiciones ? 'Sí' : 'No'));
    mostrarResultado("Opción seleccionada: " + valorSeleccionado + " - " + textoSeleccionado);

    mostrarResultado('Datos capturados correctamente. Listos para operaciones posteriores (validaciones, envío, etc.).');

    return false; // Previene recarga de página
}