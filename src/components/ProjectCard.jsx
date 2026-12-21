import { Link } from "react-router-dom";
import Icon from "./Icon";
import "../styles/projects.css";

/* ==========================================================
   Tarjeta de proyecto
   ----------------------------------------------------------
   · Sin imagen → tarjeta decorativa con iniciales.
   · Toda la tarjeta es un enlace a la página de detalle.
   ========================================================== */

function ProjectCard({ project }) {
    const { slug, name, technologies, image } = project;
    const iniciales = name
        .split(" ")
        .slice(0, 2)
        .map((palabra) => palabra[0])
        .join("");

    return (
        <Link className="proyecto-tarjeta reveal" to={`/proyectos/${slug}`}>
            <div className="proyecto-media">
                {image ? (
                    <img src={image} alt={`Captura del proyecto ${name}`} loading="lazy" />
                ) : (
                    <div className="proyecto-placeholder" aria-hidden="true">
                        <span>{iniciales}</span>
                    </div>
                )}
                <span className="proyecto-banda" aria-hidden="true"></span>
            </div>

            <div className="proyecto-cuerpo">
                <h3>{name}</h3>

                <ul className="proyecto-tags">
                    {technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
                    ))}
                </ul>

                <span className="proyecto-ver">
                    Ver proyecto
                    <Icon name="arrow" />
                </span>
            </div>
        </Link>
    );
}

export default ProjectCard;
