import { Link, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import SectionTitle from "../components/SectionTitle";
import { GITHUB_PROFILE_URL, getProjectBySlug } from "../data/projects";
import { SITE } from "../data/site";
import "../styles/project-detail.css";

/* ==========================================================
   Página de detalle de proyecto
   ----------------------------------------------------------
   Ruta: /proyectos/:slug
   ========================================================== */

function ProjectDetail() {
    const { slug } = useParams();
    const project = getProjectBySlug(slug);

    if (!project) {
        return (
            <section className="seccion detalle-vacio">
                <div className="contenedor">
                    <SectionTitle
                        id="no-encontrado-titulo"
                        etiqueta="404"
                        titulo="Proyecto no encontrado"
                        descripcion="El proyecto que buscas no existe o ha cambiado de dirección."
                    />
                    <div className="detalle-vacio-accion">
                        <Link className="boton-principal" to="/#proyectos">
                            Volver a proyectos
                            <Icon name="arrow" />
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    const { name, description, technologies, features, screenshots, available, links } =
        project;

    return (
        <article className="detalle">
            <div className="contenedor">
                <Link className="detalle-volver reveal" to="/#proyectos">
                    <Icon name="arrow" className="icon-invertido" />
                    Volver a proyectos
                </Link>

                <header className="detalle-cabecera reveal">
                    <span className="seccion-etiqueta">Proyecto</span>
                    <h1>{name}</h1>

                    <ul className="detalle-tags">
                        {technologies.map((tech) => (
                            <li key={tech}>{tech}</li>
                        ))}
                    </ul>

                    <div className="detalle-acciones">
                        {links.github ? (
                            <a
                                className="boton-principal"
                                href={links.github}
                                target="_blank"
                                rel="noreferrer noopener"
                            >
                                <Icon name="github" />
                                Ver código
                            </a>
                        ) : null}

                        {links.live ? (
                            <a
                                className="boton-secundario"
                                href={links.live}
                                target="_blank"
                                rel="noreferrer noopener"
                            >
                                <Icon name="external" />
                                Ver demo
                            </a>
                        ) : null}
                    </div>
                </header>

                <div className="detalle-portada reveal">
                    {project.image ? (
                        <img src={project.image} alt={`Captura principal de ${name}`} />
                    ) : (
                        <div className="detalle-placeholder">
                            <Icon name="image" />
                            <span>Imagen principal pendiente</span>
                            <small>public/projects/{project.slug}.jpg</small>
                        </div>
                    )}
                </div>

                <div className="detalle-rejilla">
                    <section className="detalle-bloque reveal" aria-labelledby="descripcion-titulo">
                        <h2 id="descripcion-titulo">Descripción</h2>
                        <div className="detalle-descripcion">
                            {description.split(/\n\s*\n/).map((parrafo, index) => (
                                <p key={index}>{parrafo.trim()}</p>
                            ))}
                        </div>
                    </section>

                    <section className="detalle-bloque reveal" aria-labelledby="features-titulo">
                        <h2 id="features-titulo">Características</h2>
                        <ul className="detalle-lista">
                            {features.map((feature) => (
                                <li key={feature}>
                                    <Icon name="check" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <section className="detalle-bloque reveal" aria-labelledby="capturas-titulo">
                    <h2 id="capturas-titulo">Capturas</h2>

                    {screenshots.length ? (
                        <ul className="detalle-capturas">
                            {screenshots.map((src) => (
                                <li key={src}>
                                    <img src={src} alt={`Captura de ${name}`} loading="lazy" />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="detalle-placeholder detalle-placeholder--ancho">
                            <Icon name="image" />
                            <span>Capturas pendientes de añadir</span>
                            <small>public/projects/{project.slug}-1.jpg</small>
                        </div>
                    )}
                </section>

                {!available ? (
                    <aside className="detalle-aviso reveal">
                        <span className="detalle-aviso-icono" aria-hidden="true">
                            <Icon name="info" />
                        </span>
                        <div>
                            <h2>Proyecto no disponible</h2>
                            <p>
                                La demo de este proyecto está desactivada. Puedes
                                pedir información, una demo o el acceso al código
                                escribiéndome por email o a través de GitHub.
                            </p>
                            <div className="detalle-aviso-enlaces">
                                <a href={`mailto:${SITE.email}`}>
                                    <Icon name="mail" />
                                    Solicitar información
                                </a>
                                <a
                                    href={GITHUB_PROFILE_URL}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                >
                                    <Icon name="github" />
                                    Abrir en GitHub
                                </a>
                            </div>
                        </div>
                    </aside>
                ) : null}

                <div className="detalle-pie reveal">
                    <p>¿Te interesa este proyecto o quieres ver más?</p>
                    <div className="detalle-acciones">
                        <a className="boton-principal" href={`mailto:${SITE.email}`}>
                            <Icon name="mail" />
                            Contactar
                        </a>
                        <a
                            className="boton-secundario"
                            href={GITHUB_PROFILE_URL}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            <Icon name="external" />
                            Ver más en GitHub
                        </a>
                    </div>
                </div>
            </div>
        </article>
    );
}

export default ProjectDetail;
