// Función para mostrar resultados en la página y consola
function mostrarResultado(texto) {
    const output = document.getElementById('output');
    output.textContent += texto + '\n';
    console.log(texto);
}

// Limpiar resultados antes de cada ejemplo
function limpiarResultados() {
    document.getElementById('output').textContent = '';
}

// Ejemplo 1: Formas de crear un arreglo
function ejecutarEjemplo1() {
    limpiarResultados();
    mostrarResultado('Ejemplo 1: Formas de Crear un Arreglo');

    // Arreglo vacío con push
    let fruits = [];
    fruits.push("manzana");
    fruits.push("uva");
    mostrarResultado('Arreglo vacío + push: ' + fruits);

    // Declaración con valores directos
    let fruits2 = ["peras", "mango"];
    mostrarResultado('Declaración directa: ' + fruits2);

    // Asignación como Array
    let fruits3 = Array("peras", "mango");
    mostrarResultado('Usando Array(): ' + fruits3);
}

// Ejemplo 2: Arreglos con datos heterogéneos
function ejecutarEjemplo2() {
    limpiarResultados();
    mostrarResultado('Ejemplo 2: Arreglos con Datos Heterogéneos');

    let fruits = ["peras", "mango"];
    fruits.push(15); // Número
    mostrarResultado('Después de push(15): ' + fruits);

    let persona = ["Denis", 37, "profesor"];
    fruits.push(persona); // Objeto (arreglo)
    mostrarResultado('Después de push(persona): ' + fruits);
}

// Ejemplo 3: Acceso por índice
function ejecutarEjemplo3() {
    limpiarResultados();
    mostrarResultado('Ejemplo 3: Acceso por Índice');

    let fruits = ["peras", "mango"];
    fruits.push(15);
    let persona = ["Denis", 37, "profesor"];
    fruits.push(persona);

    mostrarResultado('fruits[0]: ' + fruits[0]); // peras
    mostrarResultado('fruits[5][0]: ' + fruits[3][0]); // Denis (índice ajustado)
}

// Ejemplo 4: Recorrido con bucle for
function ejecutarEjemplo4() {
    limpiarResultados();
    mostrarResultado('Ejemplo 4: Recorrido con Bucle for');

    let fruits = ["peras", "mango"];
    fruits.push(15);
    let persona = ["Denis", 37, "profesor"];
    fruits.push(persona);

    for (let i = 0; i < fruits.length; i++) {
        mostrarResultado('Índice ' + i + ': ' + fruits[i]);
    }
}

// Ejemplo 5: Recorrido con forEach
function ejecutarEjemplo5() {
    limpiarResultados();
    mostrarResultado('Ejemplo 5: Recorrido con forEach()');

    let fruits = ["peras", "mango"];
    fruits.push(15);
    let persona = ["Denis", 37, "profesor"];
    fruits.push(persona);

    fruits.forEach(element => mostrarResultado(element));
}

// Ejemplo 6: Ejemplo con objetos (personas)
function ejecutarEjemplo6() {
    limpiarResultados();
    mostrarResultado('Ejemplo 6: Ejemplo con Objetos (Personas)');

    let persona1 = ["Denis", 37, "profesor"];
    let persona2 = ["María", 26, "administradora"];
    let persona3 = ["Pepe", 30, "ingeniero"];

    let personas = [];
    personas.push(persona1, persona2, persona3);

    mostrarResultado('Arreglo personas: ' + JSON.stringify(personas));
}

// Ejemplo 7: forEach en arreglos de objetos
function ejecutarEjemplo7() {
    limpiarResultados();
    mostrarResultado('Ejemplo 7: forEach en Arreglos de Objetos');

    let persona1 = ["Denis", 37, "profesor"];
    let persona2 = ["María", 26, "administradora"];
    let persona3 = ["Pepe", 30, "ingeniero"];

    let personas = [];
    personas.push(persona1, persona2, persona3);

    personas.forEach(p => mostrarResultado(p[0])); // Solo nombres
}

// Ejemplo 8: Función imprimir
function ejecutarEjemplo8() {
    limpiarResultados();
    mostrarResultado('Ejemplo 8: Función Imprimir');

    function imprimir(arreglo) {
        arreglo.forEach(p => mostrarResultado(p[0]));
    }

    let persona1 = ["Denis", 37, "profesor"];
    let persona2 = ["María", 26, "administradora"];
    let persona3 = ["Pepe", 30, "ingeniero"];

    let personas = [];
    personas.push(persona1, persona2, persona3);

    imprimir(personas);
}