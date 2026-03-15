import { obtenerUsuarios, obtenerPostsDeUsuario } from './api.js';

const contenedor = document.getElementById('contenedor-usuarios');
const spinner    = document.getElementById('spinner');
const estado     = document.getElementById('estado');
const btnLimpiar = document.getElementById('btnLimpiar');
const busqueda   = document.getElementById('busqueda');

function mostrarEstado(msg, tipo = 'info') {
  estado.textContent = msg;
  estado.className   = `estado-${tipo}`;
}

function renderizarTarjeta(usuario) {
  const card = document.createElement('article');
  card.className = 'tarjeta-usuario';
  card.innerHTML = `
    <h3>${usuario.name}</h3>
    <p>📧 ${usuario.email}</p>
    <p>🌐 ${usuario.website}</p>
    <button class='btn-posts' data-id='${usuario.id}'>
      Ver publicaciones
    </button>
    <div class='posts-container' hidden></div>
  `;

  // Petición anidada al hacer click para obtener los posts
  card.querySelector('.btn-posts').addEventListener('click', async (e) => {
    const postsDiv = card.querySelector('.posts-container');
    postsDiv.hidden = false;
    postsDiv.innerHTML = '<em>Cargando posts...</em>';
    try {
      const posts = await obtenerPostsDeUsuario(usuario.id);
      postsDiv.innerHTML = posts.slice(0, 3)
        .map(p => `<p><strong>${p.title}</strong></p>`)
        .join('');
    } catch (err) {
      postsDiv.innerHTML = `<span class='error'>Error: ${err.message}</span>`;
    }
  });
  return card;
}

// Evento para cargar usuarios
document.getElementById('btnCargar').addEventListener('click', async () => {
  spinner.hidden = false;
  contenedor.innerHTML = '';
  mostrarEstado('Solicitando datos...', 'info');
  try {
    const usuarios = await obtenerUsuarios();
    usuarios.forEach(u => contenedor.appendChild(renderizarTarjeta(u)));
    mostrarEstado(`${usuarios.length} usuarios cargados`, 'ok');
  } catch (err) {
    mostrarEstado(`Error: ${err.message}`, 'error');
  } finally {
    spinner.hidden = true; // Se oculta el spinner pase lo que pase
  }
});

// Evento para limpiar la vista
btnLimpiar.addEventListener('click', () => {
    contenedor.innerHTML = '';
    mostrarEstado('');
    busqueda.value = '';
});

// Filtro de búsqueda en tiempo real
busqueda.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  document.querySelectorAll('.tarjeta-usuario').forEach(card => {
    const nombre = card.querySelector('h3').textContent.toLowerCase();
    card.hidden = !nombre.includes(query);
  });
});