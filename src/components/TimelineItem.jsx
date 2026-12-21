import Icon from "./Icon";
import "../styles/timeline.css";

/* ==========================================================
   Elemento de línea temporal
   ----------------------------------------------------------
   Reutilizado por Experiencia y Educación para que ambas
   secciones mantengan el mismo diseño.
   ========================================================== */

function TimelineItem({ item, icono = "briefcase" }) {
    const { title, company, period, location, description, highlights } = item;

    return (
        <li className="timeline-item reveal">
            <span className="timeline-marca" aria-hidden="true">
                <Icon name={icono} />
            </span>

            <article className="timeline-tarjeta">
                <div className="timeline-meta">
                    <span className="timeline-periodo">
                        <Icon name="calendar" />
                        {period}
                    </span>
                    {location ? (
                        <span className="timeline-lugar">
                            <Icon name="location" />
                            {location}
                        </span>
                    ) : null}
                </div>

                <h3>{title}</h3>
                <p className="timeline-empresa">{company}</p>
                <p className="timeline-descripcion">{description}</p>

                {highlights?.length ? (
                    <ul className="timeline-lista">
                        {highlights.map((highlight) => (
                            <li key={highlight}>
                                <Icon name="check" />
                                <span>{highlight}</span>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </article>
        </li>
    );
}

export default TimelineItem;
