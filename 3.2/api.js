const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Función con async/await para obtener usuarios
export async function obtenerUsuarios() {
  const respuesta = await fetch(`${BASE_URL}/users`);
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  return await respuesta.json();
}

// Función con async/await para obtener los posts de un usuario específico
export async function obtenerPostsDeUsuario(userId) {
  const res = await fetch(`${BASE_URL}/posts?userId=${userId}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}