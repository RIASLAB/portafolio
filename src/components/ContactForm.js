import { useContext, useReducer } from 'react';
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa';
import { PortfolioContext } from '../context/PortfolioContext';
import { esEntradaPermitida, esValido, validarContacto } from '../utils/validaciones';
import { LIMITES_FORMULARIO } from '../config';
import { contactoReducer, ESTADO_INICIAL_CONTACTO } from '../reducers/contactoReducer';
import { abrirWhatsApp, hayWhatsApp } from '../services/whatsappService';
import Input from './Input';

// Formulario de contacto.
// Reglas (ver utils/validaciones.js):
//   - Nombre y apellidos: solo letras, máximo 20 caracteres.
//   - Correo: formato válido.
//   - Teléfono: solo números.
//   - Todos los campos son obligatorios.
//
// Estado: un solo useReducer con los campos, los errores y la confirmación
// (ver reducers/contactoReducer.js). Cada cambio se hace con dispatch({ type: ... }).
//
// Envío: al validar, se abre WhatsApp con el mensaje ya escrito (services/whatsappService.js).
// Sin número en el .env, funciona en modo demo.
//
// Seguridad: estos datos personales NUNCA se envían al modelo de IA
// (se evita la fuga de datos / data leakage vista en clase).
function ContactForm() {
  const { addContacto } = useContext(PortfolioContext);
  const [state, dispatch] = useReducer(contactoReducer, ESTADO_INICIAL_CONTACTO);
  const { form, errores, nombreEnviado } = state;

  // Un solo manejador para todos los campos, usando el atributo "name" del input.
  function handleChange(evento) {
    const { name, value } = evento.target;

    // Bloquea mientras se escribe lo que no se permite (números en el nombre, letras en el teléfono...).
    if (!esEntradaPermitida(name, value)) return;

    // Guarda el valor y borra el error de ese campo (si lo tenía).
    dispatch({ type: 'cambiar_campo', campo: name, valor: value });
  }

  function handleSubmit(evento) {
    evento.preventDefault();

    const nuevosErrores = validarContacto(form);

    if (!esValido(nuevosErrores)) {
      dispatch({ type: 'mostrar_errores', errores: nuevosErrores });

      // Lleva el cursor al primer campo con error (manipulación del DOM).
      const primerCampo = Object.keys(nuevosErrores)[0];
      document.getElementById('campo-' + primerCampo).focus();
      return;
    }

    addContacto({ ...form, correo: form.correo.trim() }); // también queda guardado en localStorage
    abrirWhatsApp(form); // se llama dentro del clic para que el navegador no bloquee la pestaña
    dispatch({ type: 'enviado', nombre: form.nombre.trim() });
  }

  // Renderizado condicional: si ya se envió, se muestra el mensaje de confirmación.
  if (nombreEnviado !== '') {
    return (
      <section className="card contact contact--done">
        <FaCheckCircle className="contact__success-icon" />
        <h2>¡Gracias, {nombreEnviado}!</h2>
        <p className="muted">
          {hayWhatsApp
            ? 'Se abrió WhatsApp con tu mensaje listo. Solo presiona "Enviar" y te responderemos pronto.'
            : 'Recibimos tu información correctamente (modo demo: no se abrió WhatsApp).'}
        </p>
        <button type="button" className="btn" onClick={() => dispatch({ type: 'nuevo_mensaje' })}>
          Enviar otro mensaje
        </button>
      </section>
    );
  }

  return (
    <section className="card contact">
      <h2>Formulario de contacto</h2>
      <p className="muted small">
        Todos los campos son obligatorios. Al enviar, se abrirá WhatsApp con tu mensaje listo.
        {!hayWhatsApp && ' (Modo demo: sin número configurado).'}
      </p>

      <form onSubmit={handleSubmit} noValidate className="contact__form">
        <div className="contact__row">
          <Input
            name="nombre"
            label="Nombre"
            value={form.nombre}
            error={errores.nombre}
            onChange={handleChange}
            maxLength={LIMITES_FORMULARIO.maxNombre}
          />
          <Input
            name="apellidos"
            label="Apellidos"
            value={form.apellidos}
            error={errores.apellidos}
            onChange={handleChange}
            maxLength={LIMITES_FORMULARIO.maxNombre}
          />
        </div>

        <div className="contact__row">
          <Input name="correo" label="Correo" type="email" value={form.correo} error={errores.correo} onChange={handleChange} />
          <Input
            name="telefono"
            label="Teléfono"
            type="tel"
            value={form.telefono}
            error={errores.telefono}
            onChange={handleChange}
            maxLength={LIMITES_FORMULARIO.maxTelefono}
          />
        </div>

        <Input
          name="descripcion"
          label="Descripción del proyecto"
          textarea={true}
          contador={true}
          value={form.descripcion}
          error={errores.descripcion}
          onChange={handleChange}
          maxLength={LIMITES_FORMULARIO.maxDescripcion}
        />

        <button type="submit" className="btn btn--block btn--lg">
          <FaWhatsapp size={16} /> Enviar por WhatsApp
        </button>
      </form>
    </section>
  );
}

export default ContactForm;
