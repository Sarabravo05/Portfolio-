import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "./Icon";
import { SITE } from "../data/site";
import "../styles/site-header.css";

/* ==========================================================
   Cabecera fija del sitio
   ----------------------------------------------------------
   · Navegación con anclajes a las secciones del inicio.
   · "Sobre mí" abre un desplegable con Educación,
     Experiencia y Skills.
   · En móvil se sustituye por un menú hamburguesa.
   ========================================================== */

const NAV_PRINCIPAL = [
    { label: "Inicio", to: "/#inicio" },
    { label: "Proyectos", to: "/#proyectos" },
    {
        label: "Sobre mí",
        to: "/#sobre-mi",
        desplegable: true,
        children: [
            { label: "Educación", to: "/#educacion" },
            { label: "Experiencia", to: "/#experiencia" },
            { label: "Skills", to: "/#skills" },
        ],
    },
    { label: "Contacto", to: "/#contacto" },
];

function SiteHeader() {
    const location = useLocation();
    const [fijada, setFijada] = useState(false);
    const [desplegado, setDesplegado] = useState(false);
    const [menuAbierto, setMenuAbierto] = useState(false);

    /* Sombra de fondo al hacer scroll */
    useEffect(() => {
        const alDesplazar = () => setFijada(window.scrollY > 24);
        alDesplazar();
        window.addEventListener("scroll", alDesplazar, { passive: true });
        return () => window.removeEventListener("scroll", alDesplazar);
    }, []);

    /* Al cambiar de sección o de página se cierra todo.
       Se ajusta durante el render (patrón recomendado por React)
       para no provocar renders encadenados desde un efecto. */
    const [claveAnterior, setClaveAnterior] = useState(location.key);

    if (claveAnterior !== location.key) {
        setClaveAnterior(location.key);
        setDesplegado(false);
        setMenuAbierto(false);
    }

    /* Bloquea el scroll del body con el menú móvil abierto */
    useEffect(() => {
        document.body.style.overflow = menuAbierto ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuAbierto]);

    /* Escape cierra el menú móvil */
    useEffect(() => {
        if (!menuAbierto) return undefined;

        const alPulsar = (evento) => {
            if (evento.key === "Escape") setMenuAbierto(false);
        };
        window.addEventListener("keydown", alPulsar);
        return () => window.removeEventListener("keydown", alPulsar);
    }, [menuAbierto]);

    const cerrarDesplegable = (evento) => {
        if (!evento.currentTarget.contains(evento.relatedTarget)) {
            setDesplegado(false);
        }
    };

    return (
        <header className={`site-header${fijada ? " site-header--fijada" : ""}`}>
            <Link className="site-logo" to="/#inicio" aria-label="Ir al inicio">
                {SITE.name}
                <span>.</span>
            </Link>

            {/* ---------- Escritorio ---------- */}
            <nav className="site-nav" aria-label="Navegación principal">
                <ul className="site-nav-lista">
                    {NAV_PRINCIPAL.map((item) =>
                        item.desplegable ? (
                            <li
                                className="nav-item nav-item--desplegable"
                                key={item.label}
                                onMouseEnter={() => setDesplegado(true)}
                                onMouseLeave={() => setDesplegado(false)}
                                onFocus={() => setDesplegado(true)}
                                onBlur={cerrarDesplegable}
                                onKeyDown={(evento) => {
                                    if (evento.key === "Escape") setDesplegado(false);
                                }}
                            >
                                <Link
                                    to={item.to}
                                    aria-expanded={desplegado}
                                    aria-haspopup="true"
                                >
                                    {item.label}
                                    <span className="nav-flecha" aria-hidden="true"></span>
                                </Link>

                                <ul
                                    className={`nav-desplegable${desplegado ? " nav-desplegable--abierto" : ""}`}
                                >
                                    {item.children.map((hijo) => (
                                        <li key={hijo.to}>
                                            <Link to={hijo.to}>{hijo.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ) : (
                            <li className="nav-item" key={item.to}>
                                <Link to={item.to}>{item.label}</Link>
                            </li>
                        )
                    )}
                </ul>
            </nav>

            {/* ---------- Móvil ---------- */}
            <button
                type="button"
                className={`nav-toggle${menuAbierto ? " nav-toggle--abierto" : ""}`}
                aria-expanded={menuAbierto}
                aria-controls="menu-movil"
                onClick={() => setMenuAbierto((abierto) => !abierto)}
            >
                <span className="nav-toggle-caja" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                </span>
                <span className="nav-toggle-texto">{menuAbierto ? "Cerrar" : "Menú"}</span>
            </button>

            <div
                className={`menu-movil${menuAbierto ? " menu-movil--abierto" : ""}`}
                id="menu-movil"
            >
                <nav
                    aria-label="Navegación móvil"
                    onClick={(evento) => {
                        // Cierra el menú al pulsar cualquier enlace
                        if (evento.target.closest("a")) setMenuAbierto(false);
                    }}
                >
                    <ul className="menu-movil-lista">
                        {NAV_PRINCIPAL.map((item) =>
                            item.desplegable ? (
                                <li className="menu-movil-bloque" key={item.label}>
                                    <Link className="menu-movil-titulo" to={item.to}>
                                        {item.label}
                                    </Link>
                                    <ul className="menu-movil-sublista">
                                        {item.children.map((hijo) => (
                                            <li key={hijo.to}>
                                                <Link to={hijo.to}>{hijo.label}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ) : (
                                <li key={item.to}>
                                    <Link to={item.to}>{item.label}</Link>
                                </li>
                            )
                        )}
                    </ul>
                </nav>

                <a className="boton-secundario menu-movil-cv" href={SITE.cv} download>
                    <Icon name="download" />
                    Descargar CV
                </a>
            </div>
        </header>
    );
}

export default SiteHeader;
