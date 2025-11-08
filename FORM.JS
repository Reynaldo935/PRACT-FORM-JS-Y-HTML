// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Array para almacenar registros (inicialmente vacío)
    // Cada vez que se guarda un registro se agrega al array
    // Funciona como una base de datos temporal
    let registros = [];
    let idGlobal = 1; // Contador de IDs únicos para estudiantes
    
    // Variable para navegación: Rastrear la posición actual en la lista de registros
    let posicionActual = 0;
    
    // Cargar registros desde localStorage si existen
    const storedRegistros = localStorage.getItem('registros');
    if (storedRegistros) {
        registros = JSON.parse(storedRegistros);
        // Actualizar idGlobal al máximo ID existente +1
        if (registros.length > 0) {
            idGlobal = Math.max(...registros.map(r => r.id || 0)) + 1;
        }
        console.log('Registros cargados desde localStorage:', registros);
    }
    
    // Botones superiores
    const btnNuevo = document.getElementById('nuevo');
    const btnGuardar = document.getElementById('guardar');
    const btnCancelar = document.getElementById('cancelar');
    const btnEliminar = document.getElementById('eliminar');
    const btnBuscar = document.getElementById('buscar');
    const btnBuscarAleatorio = document.getElementById('buscar-aleatorio');
    
    // Formulario
    const form = document.getElementById('student-form');
    
    // Función para cargar un estudiante en el formulario por índice
    function cargarEstudiante(index) {
        if (index >= 0 && index < registros.length) {
            const estudiante = registros[index];
            document.getElementById('nombre').value = estudiante.nombre || '';
            document.getElementById('apellido').value = estudiante.apellido || '';
            document.getElementById('carrera').value = estudiante.carrera || '';
            if (estudiante.sexo) {
                document.getElementById(estudiante.sexo).checked = true;
            }
            document.getElementById('egresado').checked = estudiante.egresado || false;
            console.log(`Estudiante cargado en posición ${index}:`, estudiante);
        }
    }
    
    // Función para ir al estudiante anterior
    function anterior() {
        if (registros.length === 0) {
            alert('No hay registros para navegar.');
            return;
        }
        if (posicionActual > 0) {
            posicionActual--;
            cargarEstudiante(posicionActual);
        } else {
            alert('Ya estás en el primer registro.');
        }
    }
    
    // Función para ir al estudiante siguiente
    function siguiente() {
        if (registros.length === 0) {
            alert('No hay registros para navegar.');
            return;
        }
        if (posicionActual < registros.length - 1) {
            posicionActual++;
            cargarEstudiante(posicionActual);
        } else {
            alert('Ya estás en el último registro.');
        }
    }
    
    // Funcionalidad para botones
    // Nuevo registro: Limpia el formulario y prepara para uno nuevo
    btnNuevo.addEventListener('click', function() {
        form.reset();
        console.log('Nuevo registro iniciado.');
    });
    
    // Guardar: Recoge datos, asigna ID único, guarda en array y localStorage
    btnGuardar.addEventListener('click', function() {
        const formData = new FormData(form);
        let data = { id: idGlobal++ }; // Asigna ID único
        for (let [key, value] of formData.entries()) {
            if (key === 'egresado') {
                data[key] = value === 'on'; // Checkbox a booleano
            } else {
                data[key] = value;
            }
        }
        
        // Validación básica: Nombre y apellido obligatorios
        if (!data.nombre || !data.apellido) {
            alert('Por favor, ingresa nombre y apellido.');
            return;
        }
        
        registros.push(data);
        localStorage.setItem('registros', JSON.stringify(registros));
        console.log(`Estudiante guardado con ID ${data.id}. Total de registros: ${registros.length}`);
        console.log('Todos los registros:', registros);
        alert(`Datos guardados. ID asignado: ${data.id}. Total estudiantes: ${registros.length}`);
        // Ir al último guardado
        posicionActual = registros.length - 1;
    });
    
    // Cancelar: Limpia el formulario
    btnCancelar.addEventListener('click', function() {
        form.reset();
        alert('Cambios cancelados.');
    });
    
    // Eliminar: Confirma antes de eliminar el último registro
    btnEliminar.addEventListener('click', function() {
        if (registros.length === 0) {
            alert('No hay registros para eliminar.');
            return;
        }
        const confirmacion = confirm('¿Estás seguro de que quieres eliminar el último registro? Esta acción no se puede deshacer.');
        if (confirmacion) {
            const eliminado = registros.pop(); // Elimina el último
            localStorage.setItem('registros', JSON.stringify(registros));
            console.log(`Registro eliminado (ID: ${eliminado.id}). Registros restantes:`, registros);
            form.reset();
            if (posicionActual >= registros.length) {
                posicionActual = registros.length - 1; // Ajustar si era el último
            }
            alert(`Registro eliminado (ID: ${eliminado.id}).`);
        } else {
            alert('Eliminación cancelada.');
        }
    });
    
    // Buscar: Filtra por nombre o apellido y muestra en consola
    btnBuscar.addEventListener('click', function() {
        const filtro = document.getElementById('filter').value.toLowerCase();
        if (!filtro) {
            alert('Ingresa un término para buscar.');
            return;
        }
        const resultados = registros.filter(r => 
            (r.nombre && r.nombre.toLowerCase().includes(filtro)) || 
            (r.apellido && r.apellido.toLowerCase().includes(filtro))
        );
        if (resultados.length > 0) {
            console.log('Resultados de búsqueda:', resultados);
            alert(`Encontrados ${resultados.length} estudiantes. Ver consola para detalles.`);
        } else {
            console.log('No se encontraron estudiantes con ese filtro.');
            alert('No se encontraron estudiantes con ese filtro.');
        }
    });
    
    // Buscar Aleatorio: Selecciona uno al azar y lo carga en el formulario
    btnBuscarAleatorio.addEventListener('click', function() {
        if (registros.length === 0) {
            alert('No hay registros para seleccionar.');
            return;
        }
        const randomIndex = Math.floor(Math.random() * registros.length);
        posicionActual = randomIndex; // Actualizar posición
        cargarEstudiante(posicionActual);
        alert(`Estudiante aleatorio cargado (ID: ${registros[posicionActual].id}).`);
    });
    
    // Campo de búsqueda (input en tiempo real, opcional)
    const filterInput = document.getElementById('filter');
    filterInput.addEventListener('input', function() {
        console.log('Filtrando por:', this.value);
    });
    
    // Paginación: Asignar funcionalidad a los botones de navegación
    const pageBtns = document.querySelectorAll('.page-btn');
    pageBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            if (index === 0) { // << Ir al primero
                if (registros.length > 0) {
                    posicionActual = 0;
                    cargarEstudiante(posicionActual);
                } else {
                    alert('No hay registros.');
                }
            } else if (index === 1) { // < Anterior
                anterior();
            } else if (index === 2) { // > Siguiente
                siguiente();
            } else if (index === 3) { // >> Ir al último
                if (registros.length > 0) {
                    posicionActual = registros.length - 1;
                    cargarEstudiante(posicionActual);
                } else {
                    alert('No hay registros.');
                }
            }
        });
    });
    
    // Inicializar: Si hay registros, cargar el primero
    if (registros.length > 0) {
        cargarEstudiante(0);
    }
});