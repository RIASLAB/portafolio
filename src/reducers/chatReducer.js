// ─────────────────────────────────────────────────────────────
// useReducer del historial del chat (se usa en el Context).
//
// Funciona como la lista de tareas vista en clase: el estado es un
// arreglo de mensajes y las acciones agregan uno o borran todos.
//
// Se usa el tercer argumento de useReducer (init) para leer el
// historial guardado en localStorage al iniciar:
//   useReducer(chatReducer, STORAGE_CHAT, cargarHistorial)
// ─────────────────────────────────────────────────────────────

// Función de inicialización (init): recibe la clave y devuelve el estado inicial.
export function cargarHistorial(clave) {
  try {
    const guardado = localStorage.getItem(clave);
    return guardado !== null ? JSON.parse(guardado) : [];
  } catch (error) {
    return [];
  }
}

export function chatReducer(state, action) {
  switch (action.type) {
    case 'agregar_mensaje': {
      return [...state, action.mensaje];
    }
    case 'borrar_historial': {
      return [];
    }
    default: {
      return state;
    }
  }
}
