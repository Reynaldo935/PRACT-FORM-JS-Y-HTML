// Arreglo global para almacenar objetos JSON
let datos = [];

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

// Función para procesar el formulario (guardar como objeto JSON)
function procesarFormulario() {
    // Capturar datos del formulario
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let sexo = document.querySelector('input[name="sexo"]:checked')?.value || 'No seleccionado';
    let condiciones = document.getElementById("condiciones").checked;
    let lista = document.getElementById("opciones");
    let valorSeleccionado = lista.options[lista.selectedIndex].value;
    let textoSeleccionado = lista.options[lista.selectedIndex].text;

    // Crear objeto JSON con propiedades nombradas
    let nuevoElemento = {
        nombre,
        apellido,
        sexo,
        condiciones,
        valorSeleccionado,
        textoSeleccionado
    };

    // Agregar al arreglo global
    datos.push(nuevoElemento);

    mostrarResultado('Registro guardado en posición ' + (datos.length - 1) + ': ' + JSON.stringify(nuevoElemento));

    // Limpiar formulario
    document.getElementById("miFormulario").reset();

    return false; // Previene recarga
}

// Función para visualizar registro por índice (usando notación punto)
function visualizar() {
    limpiarResultados();
    let indice = parseInt(document.getElementById("indice").value);

    if (isNaN(indice) || indice < 0 || indice >= datos.length) {
        mostrarResultado('Índice inválido. Debe ser un número entre 0 y ' + (datos.length - 1));
        return;
    }

    // Acceder al objeto JSON por índice
    let elemento = datos[indice];

    // Acceso con notación punto (más legible)
    let resultado = `Registro en índice ${indice}:\n`;
    resultado += `Nombre: ${elemento.nombre}\n`;
    resultado += `Apellido: ${elemento.apellido}\n`;
    resultado += `Sexo: ${elemento.sexo}\n`;
    resultado += `Acepta condiciones: ${elemento.condiciones ? 'Sí' : 'No'}\n`;
    resultado += `Opción seleccionada: ${elemento.valorSeleccionado} - ${elemento.textoSeleccionado}`;

    mostrarResultado(resultado);
}