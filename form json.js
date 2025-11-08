// Evento DOMContentLoaded: Espera a que cargue el HTML antes de ejecutar JS
document.addEventListener('DOMContentLoaded', function() {
    // Array para almacenar registros JSON: Actúa como base de datos temporal, persiste en localStorage
    let registros = [];
    // Contador de IDs únicos: Se autoincrementa para asignar IDs únicos a cada estudiante
    let idGlobal = 1;
    
    // Variable para navegación: Rastrear la posición actual en la lista de registros
    let posicionActual = 0;
    
    // Cargar registros desde localStorage: Si existen, parsea y actualiza idGlobal para evitar duplicados
    const storedRegistros = localStorage.getItem('registros');
    if (storedRegistros) {
        registros = JSON.parse(storedRegistros);
        if (registros.length > 0) {
            idGlobal = Math.max(...registros.map(r => r.id || 0)) + 1; // Calcula el próximo ID
        }
        console.log('Registros cargados desde localStorage:', registros);
    }
    
    // Referencias a elementos DOM: Para manipular botones, form y output
    const btnNuevo = document.getElementById('nuevo');
    const btnGuardar = document.getElementById('guardar');
    const btnActualizar = document.getElementById('actualizar');
    const btnCancelar = document.getElementById('cancelar');
    const btnEliminar = document.getElementById('eliminar');
    const btnBuscar = document.getElementById('buscar');
    const btnBuscarAleatorio = document.getElementById('buscar-aleatorio');
    const btnCargarId = document.getElementById('cargar-id');
    const btnMostrarTodos = document.getElementById('mostrar-todos');
    const form = document.getElementById('student-form');
    const output = document.getElementById('output');
    
    // Función para limpiar output: Borra el contenido del área de resultados en la página
    function limpiarOutput() {
        output.textContent = '';
    }
    
    // Función para mostrar en output: Agrega texto al área visible de la página (en lugar de solo consola)
    // Modificada para permitir HTML clickable cuando se muestren registros
    function mostrarEnOutput(texto, esListaRegistros = false, listaRegistros = []) {
        if (esListaRegistros) {
            // Generar HTML clickable para registros
            let html = `Encontrados ${listaRegistros.length} estudiantes:\n`;
            listaRegistros.forEach((registro, index) => {
                html += `<div class="registro-clickable" data-index="${registros.indexOf(registro)}" style="cursor: pointer; margin: 5px 0; padding: 5px; border: 1px solid #ccc; border-radius: 4px;">${JSON.stringify(registro, null, 2)}</div>`;
            });
            output.innerHTML = html;
            // Añadir event listeners a los elementos clickable
            const clickables = output.querySelectorAll('.registro-clickable');
            clickables.forEach(clickable => {
                clickable.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    cargarRegistroPorIndice(index);
                });
            });
        } else {
            output.textContent += texto + '\n';
        }
        console.log(texto); // También en consola para debug
    }
    
    // Función para cargar un registro por índice al formulario
    function cargarRegistroPorIndice(index) {
        if (index >= 0 && index < registros.length) {
            const estudiante = registros[index];
            cargarAlFormulario(estudiante);
            posicionActual = index; // Actualizar posición actual
            limpiarOutput();
            mostrarEnOutput(`Registro cargado al formulario (ID: ${estudiante.id}).`);
        }
    }
    
    // Función para mostrar estudiante actual en formulario (para navegación)
    function mostrarEstudianteActual() {
        if (registros.length > 0) {
            cargarRegistroPorIndice(posicionActual);
        }
    }
    
    // Función de validación: Verifica campos obligatorios y formatos (letras para nombre/apellido, email, fecha no futura)
    function validarDatos(data) {
        // Nombre: Solo letras y espacios
        const regexLetras = /^[a-zA-Z\s]+$/;
        if (!data.nombre || !regexLetras.test(data.nombre)) {
            alert('El nombre debe contener solo letras y espacios.');
            return false;
        }
        // Apellido: Solo letras y espacios
        if (!data.apellido || !regexLetras.test(data.apellido)) {
            alert('El apellido debe contener solo letras y espacios.');
            return false;
        }
        // Email: Formato básico
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!data.email || !regexEmail.test(data.email)) {
            alert('Ingresa un email válido.');
            return false;
        }
        // Fecha nacimiento: Debe ser válida y no futura
        if (!data['fecha-nacimiento']) {
            alert('Ingresa una fecha de nacimiento.');
            return false;
        }
        const fecha = new Date(data['fecha-nacimiento']);
        const hoy = new Date();
        if (isNaN(fecha.getTime()) || fecha > hoy) {
            alert('Ingresa una fecha de nacimiento válida (no futura).');
            return false;
        }
        return true; // Todo válido
    }
    
    // Función para cargar datos al formulario desde un objeto JSON: Bidireccional (JSON -> Formulario)
    function cargarAlFormulario(estudiante) {
        document.getElementById('nombre').value = estudiante.nombre || '';
        document.getElementById('apellido').value = estudiante.apellido || '';
        document.getElementById('email').value = estudiante.email || '';
        document.getElementById('fecha-nacimiento').value = estudiante['fecha-nacimiento'] || '';
        document.getElementById('direccion').value = estudiante.direccion || '';
        document.getElementById('notas').value = estudiante.notas || '';
        document.getElementById('carrera').value = estudiante.carrera || '';
        if (estudiante.sexo) {
            document.getElementById(estudiante.sexo).checked = true;
        }
        document.getElementById('egresado').checked = estudiante.egresado || false;
    }
    
    // Event listener para Nuevo: Limpia el formulario para un nuevo registro
    btnNuevo.addEventListener('click', function() {
        form.reset();
        limpiarOutput();
        mostrarEnOutput('Nuevo registro iniciado. Formulario limpiado.');
    });
    
    // Event listener para Guardar: Valida, asigna ID, guarda en array/localStorage (máx 100)
    btnGuardar.addEventListener('click', function() {
        if (registros.length >= 100) {
            alert('Máximo de 100 alumnos alcanzado. No se puede guardar más.');
            return;
        }
        const formData = new FormData(form);
        let data = { id: idGlobal++ }; // Asigna ID único
        for (let [key, value] of formData.entries()) {
            if (key === 'egresado') {
                data[key] = value === 'on'; // Checkbox a booleano
            } else {
                data[key] = value;
            }
        }
        if (!validarDatos(data)) return; // Valida antes de guardar
        registros.push(data);
        localStorage.setItem('registros', JSON.stringify(registros));
        posicionActual = registros.length - 1; // Ir al último guardado
        limpiarOutput();
        mostrarEnOutput(`Estudiante guardado con ID ${data.id}. Total: ${registros.length}`);
    });
    
    // Event listener para Actualizar: Busca por ID en input de filtro y actualiza el registro existente
    btnActualizar.addEventListener('click', function() {
        const id = parseInt(document.getElementById('filter').value);
        if (isNaN(id) || id < 1) {
            alert('Ingresa un ID válido en el campo de búsqueda para actualizar.');
            return;
        }
        const index = registros.findIndex(r => r.id === id);
        if (index === -1) {
            alert('No se encontró un registro con ese ID.');
            return;
        }
        const formData = new FormData(form);
        let data = { id }; // Mantiene el ID
        for (let [key, value] of formData.entries()) {
            if (key === 'egresado') {
                data[key] = value === 'on';
            } else {
                data[key] = value;
            }
        }
        if (!validarDatos(data)) return;
        registros[index] = data; // Actualiza en array
        localStorage.setItem('registros', JSON.stringify(registros));
        posicionActual = index; // Actualizar posición
        limpiarOutput();
        mostrarEnOutput(`Registro con ID ${id} actualizado.`);
    });
    
    // Event listener para Cancelar: Limpia el formulario sin guardar
    btnCancelar.addEventListener('click', function() {
        form.reset();
        limpiarOutput();
        mostrarEnOutput('Cambios cancelados. Formulario limpiado.');
    });
    
    // Event listener para Eliminar: Confirma y elimina el último registro
    btnEliminar.addEventListener('click', function() {
        if (registros.length === 0) {
            alert('No hay registros para eliminar.');
            return;
        }
        const confirmacion = confirm('¿Estás seguro de que quieres eliminar el último registro? Esta acción no se puede deshacer.');
        if (confirmacion) {
            const eliminado = registros.pop();
            localStorage.setItem('registros', JSON.stringify(registros));
            if (posicionActual >= registros.length) {
                posicionActual = registros.length - 1; // Ajustar si era el último
            }
            limpiarOutput();
            mostrarEnOutput(`Registro eliminado (ID: ${eliminado.id}). Registros restantes: ${registros.length}`);
        } else {
            mostrarEnOutput('Eliminación cancelada.');
        }
    });
    
    // Event listener para Buscar: Filtra por nombre, apellido o ID y muestra en output
    btnBuscar.addEventListener('click', function() {
        const filtro = document.getElementById('filter').value.toLowerCase();
        if (!filtro) {
            alert('Ingresa un término para buscar.');
            return;
        }
        const resultados = registros.filter(r => 
            (r.nombre && r.nombre.toLowerCase().includes(filtro)) || 
            (r.apellido && r.apellido.toLowerCase().includes(filtro)) || 
            (r.id && r.id.toString() === filtro)
        );
        limpiarOutput();
        if (resultados.length > 0) {
            mostrarEnOutput('', true, resultados); // Mostrar como lista clickable
        } else {
            mostrarEnOutput('No se encontraron estudiantes con ese filtro.');
        }
    });
    
    // Event listener para Buscar Aleatorio: Carga uno al azar en el formulario (JSON -> Formulario)
    btnBuscarAleatorio.addEventListener('click', function() {
        if (registros.length === 0) {
            alert('No hay registros para seleccionar.');
            return;
        }
        const randomIndex = Math.floor(Math.random() * registros.length);
        posicionActual = randomIndex; // Actualizar posición
        mostrarEstudianteActual();
    });
    
    // Event listener para Cargar por ID: Carga un registro específico por ID al formulario (JSON -> Formulario)
    btnCargarId.addEventListener('click', function() {
        const id = parseInt(document.getElementById('filter').value);
        if (isNaN(id) || id < 1) {
            alert('Ingresa un ID válido en el campo de búsqueda.');
            return;
        }
        const index = registros.findIndex(r => r.id === id);
        if (index === -1) {
            alert('No se encontró un registro con ese ID.');
            return;
        }
        posicionActual = index; // Actualizar posición
        mostrarEstudianteActual();
    });
    
    // Event listener para Mostrar Todos: Muestra el JSON completo en output como lista clickable
    btnMostrarTodos.addEventListener('click', function() {
        limpiarOutput();
        if (registros.length === 0) {
            mostrarEnOutput('No hay registros guardados.');
        } else {
            mostrarEnOutput('', true, registros); // Mostrar como lista clickable
        }
    });
    
    // Funciones de navegación
    function anterior() {
        if (registros.length === 0) {
            alert('No hay registros para navegar.');
            return;
        }
        if (posicionActual > 0) {
            posicionActual--;
            mostrarEstudianteActual();
        } else {
            alert('Ya estás en el primer registro.');
        }
    }
    
    function siguiente() {
        if (registros.length === 0) {
            alert('No hay registros para navegar.');
            return;
        }
        if (posicionActual < registros.length - 1) {
            posicionActual++;
            mostrarEstudianteActual();
        } else {
            alert('Ya estás en el último registro.');
        }
    }
    
    // Paginación: Asignar funcionalidad a los botones de navegación
    const pageBtns = document.querySelectorAll('.page-btn');
    pageBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            if (index === 0) { // &lt;&lt; Primera página (ir al primero)
                if (registros.length > 0) {
                    posicionActual = 0;
                    mostrarEstudianteActual();
                }
            } else if (index === 1) { // &lt; Anterior
                anterior();
            } else if (index === 2) { // &gt; Siguiente
                siguiente();
            } else if (index === 3) { // &gt;&gt; Última página (ir al último)
                if (registros.length > 0) {
                    posicionActual = registros.length - 1;
                    mostrarEstudianteActual();
                }
            }
        });
    });
    
    // Inicializar: Si hay registros, mostrar el primero
    if (registros.length > 0) {
        mostrarEstudianteActual();
    }
}); // Cierre del event listener principal