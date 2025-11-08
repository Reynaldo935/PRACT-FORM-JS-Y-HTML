// Arreglo global para almacenar registros
let data = [];

// Función para mostrar resultados en la página y consola
function mostrarResultado(texto) {
    const output = document.getElementById('output');
    output.innerHTML += texto + '\n'; // Usar innerHTML para formateo
    console.log(texto);
}

// Limpiar resultados
function limpiarResultados() {
    document.getElementById('output').innerHTML = '';
}

// Función para procesar el formulario (guardar en arreglo global)
function procesarFormulario() {
    // Capturar datos del formulario
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let sexo = document.querySelector('input[name="sexo"]:checked')?.value || 'No seleccionado';
    let condiciones = document.getElementById("condiciones").checked;
    let lista = document.getElementById("opciones");
    let valorSeleccionado = lista.options[lista.selectedIndex].value;
    let textoSeleccionado = lista.options[lista.selectedIndex].text;

    // Crear nuevo arreglo con los datos
    let newElement = [nombre, apellido, sexo, condiciones, valorSeleccionado, textoSeleccionado];

    // Agregar al arreglo global
    data.push(newElement);

    mostrarResultado('Registro guardado en posición ' + (data.length - 1) + ': ' + JSON.stringify(newElement));

    // Limpiar formulario
    document.getElementById("miFormulario").reset();

    return false; // Previene recarga
}

// Función para visualizar registro por índice
function visualizar() {
    limpiarResultados();
    let indice = parseInt(document.getElementById("indice").value);

    if (isNaN(indice) || indice < 0 || indice >= data.length) {
        mostrarResultado('Índice inválido. Debe ser un número entre 0 y ' + (data.length - 1));
        return;
    }

    // Recuperar registro
    let registro = data[indice];
    let nombre = registro[0];
    let apellido = registro[1];
    let sexo = registro[2];
    let condiciones = registro[3] ? 'Sí' : 'No';
    let valorSeleccionado = registro[4];
    let textoSeleccionado = registro[5];

    // Construir cadena formateada
    let resultado = `Registro en índice ${indice}:\n`;
    resultado += `Nombre: ${nombre}\n`;
    resultado += `Apellido: ${apellido}\n`;
    resultado += `Sexo: ${sexo}\n`;
    resultado += `Acepta condiciones: ${condiciones}\n`;
    resultado += `Opción seleccionada: ${valorSeleccionado} - ${textoSeleccionado}`;

    mostrarResultado(resultado);
}