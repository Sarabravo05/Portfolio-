import Icon from "../components/Icon";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";
import { GITHUB_PROFILE_URL, PROJECTS } from "../data/projects";
import { SITE } from "../data/site";
import "../styles/projects.css";

/* ==========================================================
   Proyectos
   ----------------------------------------------------------
   · Rejilla de tarjetas → enlace a la página de detalle.
   · Aviso para solicitar información de proyectos
     no disponibles.
   · Botón "Ver más en GitHub".
   ========================================================== */

function Projects() {
    return (
        <section className="seccion proyectos" id="proyectos" aria-labelledby="proyectos-titulo">
            <div className="contenedor">
                <SectionTitle
                    id="proyectos-titulo"
                    etiqueta="Trabajo reciente"
                    titulo="Proyectos"
                    descripcion="Una selección de proyectos con su descripción, tecnologías y detalles."
                />

                <div className="proyectos-rejilla">
                    {PROJECTS.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                    ))}
                </div>

                <div className="proyectos-aviso reveal">
                    <span className="proyectos-aviso-icono" aria-hidden="true">
                        <Icon name="info" />
                    </span>

                    <div>
                        <h3>¿Un proyecto no está disponible?</h3>
                        <p>
                            Si la demo de algún proyecto está desactivada o el
                            repositorio es privado, puedes pedir información,
                            una demo o el acceso al código escribiéndome por
                            email o a través de GitHub.
                        </p>

                        <div className="proyectos-aviso-enlaces">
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
                </div>

                <div className="proyectos-accion reveal">
                    <a
                        className="boton-principal"
                        href={GITHUB_PROFILE_URL}
                        target="_blank"
                        rel="noreferrer noopener"
                    >
                        Ver más en GitHub
                        <Icon name="external" />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Projects;
