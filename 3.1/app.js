// Selección de elementos
const btnAgregar = document.getElementById('btnAgregar');
const inputTarea = document.getElementById('nuevaTarea');
const lista      = document.getElementById('listaTareas');
const titulo     = document.getElementById('titulo');

// Colores para el doble clic
const colores = ['#1F3864', '#2E5FA3', '#E8A020', '#27AE60'];
let colorIdx = 0;

// Función para agregar una tarea al DOM
function agregarTarea() {
  const texto = inputTarea.value.trim();
  if (!texto) return;

  // Crear elementos
  const li     = document.createElement('li');
  const span   = document.createElement('span');
  const btnDel = document.createElement('button');

  span.textContent   = texto;
  btnDel.textContent = '✕';
  btnDel.className   = 'btn-eliminar';

  // Evento para eliminar el nodo
  btnDel.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que se marque como completada al borrar
    li.remove();
  });

  // Evento para marcar como completada
  span.addEventListener('click', () => {
    li.classList.toggle('completada');
  });

  li.appendChild(span);
  li.appendChild(btnDel);
  lista.appendChild(li);

  inputTarea.value = '';  // Limpiar el campo
  inputTarea.focus();
}

// Escuchar el botón y la tecla Enter
btnAgregar.addEventListener('click', agregarTarea);
inputTarea.addEventListener('keyup', e => {
  if (e.key === 'Enter') agregarTarea();
});

// Cambiar color del título al hacer doble clic
titulo.addEventListener('dblclick', () => {
  colorIdx = (colorIdx + 1) % colores.length;
  titulo.style.color = colores[colorIdx];
});

// Contador dinámico de tareas con MutationObserver
function actualizarContador() {
  const total = lista.querySelectorAll('li').length;
  titulo.setAttribute('data-count', total);
  titulo.textContent = `Mi Lista de Tareas (${total})`;
}

const observer = new MutationObserver(actualizarContador);
observer.observe(lista, { childList: true });