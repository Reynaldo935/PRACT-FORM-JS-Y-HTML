(() => {
  // Variables DOM
  const tbody = document.getElementById('tabla-cuerpo');
  const btnNuevo = document.getElementById('boton-nuevo');
  const btnAgregar = document.getElementById('boton-agregar');
  const btnCancelar = document.getElementById('boton-cancelar');

  // Campos del formulario
  const inputNombre = document.getElementById('input-nombre');
  const inputCreador = document.getElementById('input-creador');
  const inputDesarrolladora = document.getElementById('input-desarrolladora');
  const inputFecha = document.getElementById('input-fecha');
  const inputImgJuego = document.getElementById('input-img-juego');
  const inputImgDesarrolladora = document.getElementById('input-img-desarrolladora');
  const radioEdad = () => document.querySelector('input[name="edad"]:checked');

  // Datos iniciales ejemplo
  let juegos = [
    {
      nombre:"Free Fire",
      creador:"Garena",
      desarrolladora:"111dots Studio",
      fecha:"2017-12-04",
      edad:"Mayores de edad",
      imgJuego:"https://via.placeholder.com/80x50/13c3ff/ffffff?text=Free+Fire",
      imgDesarrolladora:"https://via.placeholder.com/80x50/000000/fff?text=Garena"
    },
    {
      nombre:"Clash Royale",
      creador:"Supercell",
      desarrolladora:"Supercell",
      fecha:"2016-03-02",
      edad:"17 a 21 años",
      imgJuego:"https://via.placeholder.com/80x50/febe10/000?text=Clash+Royale",
      imgDesarrolladora:"https://via.placeholder.com/80x50/0a0a0a/fff?text=Supercell"
    }
  ];

  // Mostrar tabla completa
  function renderizarTabla(){
    tbody.innerHTML = '';
    juegos.forEach((juego, i) => {
      const fila = document.createElement('tr');

      fila.innerHTML = `
        <td>${juego.nombre}</td>
        <td class="img-cell"><img src="${juego.imgJuego}" alt="Imagen de ${juego.nombre}" /></td>
        <td class="img-cell"><img src="${juego.imgDesarrolladora}" alt="Imagen de ${juego.desarrolladora}" /></td>
        <td>${juego.creador}</td>
        <td>${juego.desarrolladora}</td>
        <td>${new Date(juego.fecha).toLocaleDateString('es-ES')}</td>
        <td>${juego.edad}</td>
        <td><button class="btn-eliminar" aria-label="Eliminar ${juego.nombre}" data-index="${i}">Eliminar</button></td>
      `;

      tbody.appendChild(fila);
    });

    // Asignar eventos a botones eliminar
    document.querySelectorAll('.btn-eliminar').forEach(btn => {
      btn.addEventListener('click', e => {
        const index = parseInt(e.target.dataset.index);
        if (confirm(`¿Eliminar el juego "${juegos[index].nombre}"?`)) {
          juegos.splice(index,1);
          renderizarTabla();
        }
      });
    });
  }

  // Limpiar formulario
  function limpiarFormulario() {
    inputNombre.value = '';
    inputCreador.value = '';
    inputDesarrolladora.value = '';
    inputFecha.value = '';
    inputImgJuego.value = '';
    inputImgDesarrolladora.value = '';
    const radios = document.querySelectorAll('input[name="edad"]');
    radios.forEach(r => r.checked = false);
  }

  // Mostrar formulario (botón nuevo) - solo limpia y activa inputs
  btnNuevo.addEventListener('click', () => {
    limpiarFormulario();
    inputNombre.focus();
  });

  // Cancelar - limpia formulario
  btnCancelar.addEventListener('click', () => {
    limpiarFormulario();
  });

  // Agregar juego validando campos
  btnAgregar.addEventListener('click', () => {
    const nombre = inputNombre.value.trim();
    const creador = inputCreador.value.trim();
    const desarrolladora = inputDesarrolladora.value.trim();
    const fecha = inputFecha.value;
    const imgJuego = inputImgJuego.value.trim();
    const imgDesarrolladora = inputImgDesarrolladora.value.trim();
    const edad = radioEdad()?.value || '';

    if (!nombre || !creador || !desarrolladora || !fecha || !edad || !imgJuego || !imgDesarrolladora) {
      alert('Por favor, complete todos los campos y seleccione la edad dirigida.');
      return;
    }

    // Verificar que no exista juego con el mismo nombre para evitar duplicados
    const existe = juegos.some(j => j.nombre.toLowerCase() === nombre.toLowerCase());
    if (existe) {
      alert('Ya existe un juego con ese nombre.');
      return;
    }

    juegos.push({ nombre, creador, desarrolladora, fecha, edad, imgJuego, imgDesarrolladora });
    renderizarTabla();
    limpiarFormulario();
    alert('Juego agregado con éxito.');
  });

  // Mostrar tabla al iniciar
  renderizarTabla();
})();