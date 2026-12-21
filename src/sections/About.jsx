import { useState } from "react";
import Icon from "../components/Icon";
import SectionTitle from "../components/SectionTitle";
import { SITE, SOCIAL_LINKS } from "../data/site";
import "../styles/about.css";

/* ==========================================================
   Sobre mí
   ----------------------------------------------------------
   · Espacio para la fotografía personal:
     coloca el archivo en public/foto-perfil.jpg
     (si no existe, se muestra un marcador de posición).
   · Descripción profesional: formación DAW, conocimientos
     técnicos, experiencia y motivación.
   ========================================================== */

const ICONO_SOCIAL = { email: "mail", github: "github", linkedin: "linkedin" };

function About() {
    const [fotoDisponible, setFotoDisponible] = useState(true);

    return (
        <section className="seccion sobre-mi" id="sobre-mi" aria-labelledby="sobre-mi-titulo">
            <div className="contenedor">
                <SectionTitle
                    id="sobre-mi-titulo"
                    etiqueta="Sobre mí"
                    titulo="Un poco más sobre mí"
                    descripcion="Formación, experiencia y motivación detrás de mi trabajo."
                />

                <div className="sobre-mi-rejilla">
                    <figure className="sobre-foto reveal">
                        {fotoDisponible ? (
                            <img
                                src={SITE.photo}
                                alt={`Fotografía de ${SITE.name}`}
                                onError={() => setFotoDisponible(false)}
                            />
                        ) : (
                            <div className="sobre-foto-placeholder">
                                <Icon name="image" />
                                <span>Foto personal</span>
                                <small>public/foto-perfil.jpg</small>
                            </div>
                        )}
                        <figcaption className="sobre-foto-pie">
                            <span className="sobre-foto-punto" aria-hidden="true"></span>
                            {SITE.location}
                        </figcaption>
                    </figure>

                    <div className="sobre-texto reveal">
                        <h3>Hola, soy {SITE.name}</h3>

                        <p>
                            Soy desarrolladora web con formación en{" "}
                            <strong>
                                Desarrollo de Aplicaciones Web (DAW)
                            </strong>
                            , donde he adquirido una base sólida en programación,
                            bases de datos, entornos de desarrollo y despliegue de
                            aplicaciones.
                        </p>

                        <p>
                            Me especializo en el lado del <strong>frontend</strong>:
                            me interesa convertir una idea o un diseño en interfaces
                            claras, rápidas y accesibles, cuidando la experiencia de
                            usuario y el detalle visual en cada pantalla. Disfruto
                            trabajando con <strong>React</strong> y con las
                            tecnologías que lo acompañan, y sigo aprendiendo de cada
                            proyecto que emprendo.
                        </p>

                        <p>
                            Lo que más me motiva de la web es su capacidad para
                            llegar a cualquier persona: me gusta resolver problemas
                            reales, iterar hasta que la solución se siente natural y
                            mantener un código limpio que otra persona pueda
                            entender y hacer crecer.
                        </p>

                        <ul className="sobre-datos">
                            <li>
                                <Icon name="graduation" />
                                <span>Grado en Desarrollo de Aplicaciones Web (DAW)</span>
                            </li>
                            <li>
                                <Icon name="location" />
                                <span>{SITE.location}</span>
                            </li>
                            <li>
                                <Icon name="check" />
                                <span>Disponible para nuevas oportunidades</span>
                            </li>
                        </ul>

                        <ul className="sobre-enlaces">
                            {SOCIAL_LINKS.map((red) => (
                                <li key={red.id}>
                                    <a
                                        href={red.href}
                                        target={red.external ? "_blank" : undefined}
                                        rel={red.external ? "noreferrer noopener" : undefined}
                                    >
                                        <Icon name={ICONO_SOCIAL[red.id]} />
                                        {red.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
