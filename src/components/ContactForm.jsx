import { useState } from "react";
import Icon from "./Icon";
import { SITE } from "../data/site";
import "../styles/contact.css";

/* ==========================================================
   Formulario de contacto con validación
   ----------------------------------------------------------
   Sin backend: la validación es 100% cliente y, si todo es
   correcto, se ofrece enviar el mensaje por el correo real.
   ========================================================== */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validar = ({ nombre, email, mensaje }) => {
    const errores = {};

    if (!nombre.trim()) errores.nombre = "Escribe tu nombre.";
    else if (nombre.trim().length < 2) errores.nombre = "El nombre es demasiado corto.";

    if (!email.trim()) errores.email = "Escribe tu correo electrónico.";
    else if (!EMAIL_REGEX.test(email.trim()))
        errores.email = "Escribe un correo electrónico válido.";

    if (!mensaje.trim()) errores.mensaje = "Escribe un mensaje.";
    else if (mensaje.trim().length < 10)
        errores.mensaje = "El mensaje debe tener al menos 10 caracteres.";

    return errores;
};

const CAMPOS_INICIALES = { nombre: "", email: "", mensaje: "" };

function ContactForm() {
    const [valores, setValores] = useState(CAMPOS_INICIALES);
    const [errores, setErrores] = useState({});
    const [enviado, setEnviado] = useState(false);

    const cambiar = (evento) => {
        const { name, value } = evento.target;

        setValores((prev) => ({ ...prev, [name]: value }));
        setEnviado(false);

        // Revalida en caliente solo si ya existía un error en ese campo
        setErrores((prev) => {
            if (!prev[name]) return prev;

            const fallos = validar({ ...valores, [name]: value });
            const copia = { ...prev };

            if (fallos[name]) copia[name] = fallos[name];
            else delete copia[name];

            return copia;
        });
    };

    const validarAlPerder = (evento) => {
        const { name, value } = evento.target;
        const fallos = validar({ ...valores, [name]: value });

        setErrores((prev) => {
            const copia = { ...prev };
            if (fallos[name]) copia[name] = fallos[name];
            else delete copia[name];
            return copia;
        });
    };

    const enviar = (evento) => {
        evento.preventDefault();

        const fallos = validar(valores);
        setErrores(fallos);

        if (Object.keys(fallos).length > 0) {
            const primerCampo = Object.keys(fallos)[0];
            document.getElementById(primerCampo)?.focus();
            return;
        }

        setEnviado(true);
        setValores(CAMPOS_INICIALES);
    };

    const errorDe = (campo) =>
        errores[campo] ? (
            <span className="campo-error" id={`${campo}-error`} role="alert">
                {errores[campo]}
            </span>
        ) : null;

    const propsCampo = (campo) => ({
        name: campo,
        id: campo,
        value: valores[campo],
        onChange: cambiar,
        onBlur: validarAlPerder,
        "aria-invalid": Boolean(errores[campo]),
        "aria-describedby": errores[campo] ? `${campo}-error` : undefined,
    });

    return (
        <form className="formulario reveal" onSubmit={enviar} noValidate>
            <div className="campo">
                <label htmlFor="nombre">Nombre</label>
                <input type="text" placeholder="Tu nombre" autoComplete="name" {...propsCampo("nombre")} />
                {errorDe("nombre")}
            </div>

            <div className="campo">
                <label htmlFor="email">Correo electrónico</label>
                <input
                    type="email"
                    placeholder="tu@email.com"
                    autoComplete="email"
                    {...propsCampo("email")}
                />
                {errorDe("email")}
            </div>

            <div className="campo">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea
                    rows="5"
                    placeholder="Cuéntame en qué puedo ayudarte…"
                    {...propsCampo("mensaje")}
                />
                {errorDe("mensaje")}
            </div>

            <button type="submit" className="boton-principal formulario-enviar">
                Enviar mensaje
                <Icon name="send" />
            </button>

            {enviado ? (
                <p className="formulario-exito" role="status">
                    <Icon name="check" />
                    Mensaje validado. Escríbeme directamente a{" "}
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a> para enviarlo.
                </p>
            ) : null}
        </form>
    );
}

export default ContactForm;
