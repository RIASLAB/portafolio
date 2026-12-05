// ─────────────────────────────────────────────────────────────
// useReducer del formulario de contacto.
//
// El formulario tiene varios campos (nombre, apellidos, correo, teléfono y
// descripción), sus errores y el mensaje de confirmación. En lugar de un
// useState por cada cosa, todo vive en un solo estado y cada cambio es
// una acción que procesa la función reductora.
// ─────────────────────────────────────────────────────────────

export const FORM_INICIAL = { nombre: '', apellidos: '', correo: '', telefono: '', descripcion: '' };

export const ESTADO_INICIAL_CONTACTO = {
  form: FORM_INICIAL,
  errores: {},
  nombreEnviado: '', // si tiene texto, se muestra el mensaje de confirmación
};

export function contactoReducer(state, action) {
  switch (action.type) {
    // El usuario escribe en un campo: se guarda el valor y se borra el error de ese campo.
    case 'cambiar_campo': {
      return {
        ...state,
        form: { ...state.form, [action.campo]: action.valor },
        errores: { ...state.errores, [action.campo]: undefined },
      };
    }
    // Al enviar con errores: se guardan para mostrarlos debajo de cada campo.
    case 'mostrar_errores': {
      return {
        ...state,
        errores: action.errores,
      };
    }
    // Envío correcto: se limpia el formulario y se guarda el nombre para la confirmación.
    case 'enviado': {
      return {
        form: FORM_INICIAL,
        errores: {},
        nombreEnviado: action.nombre,
      };
    }
    // Botón "Enviar otro mensaje".
    case 'nuevo_mensaje': {
      return ESTADO_INICIAL_CONTACTO;
    }
    default: {
      return state;
    }
  }
}
