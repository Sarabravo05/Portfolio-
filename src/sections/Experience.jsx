import SectionTitle from "../components/SectionTitle";
import TimelineItem from "../components/TimelineItem";
import { EXPERIENCE } from "../data/experience";
/* Los estilos de la línea temporal viven en styles/timeline.css */

/* ==========================================================
   Experiencia laboral (línea temporal)
   ========================================================== */

function Experience() {
    return (
        <section className="seccion experiencia" id="experiencia" aria-labelledby="experiencia-titulo">
            <div className="contenedor">
                <SectionTitle
                    id="experiencia-titulo"
                    etiqueta="Trayectoria"
                    titulo="Experiencia"
                    descripcion="Puestos, responsabilidades y resultados en los que he trabajado."
                />

                <ol className="timeline">
                    {EXPERIENCE.map((item) => (
                        <TimelineItem key={item.id} item={item} icono="briefcase" />
                    ))}
                </ol>
            </div>
        </section>
    );
}

export default Experience;
