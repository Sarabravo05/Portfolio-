import SectionTitle from "../components/SectionTitle";
import TimelineItem from "../components/TimelineItem";
import { EDUCATION } from "../data/education";
/* Los estilos de la línea temporal viven en styles/timeline.css */

/* ==========================================================
   Educación y cursos
   ----------------------------------------------------------
   Mismo sistema de línea temporal que Experiencia para
   mantener la consistencia visual.
   ========================================================== */

function Education() {
    return (
        <section className="seccion educacion" id="educacion" aria-labelledby="educacion-titulo">
            <div className="contenedor">
                <SectionTitle
                    id="educacion-titulo"
                    etiqueta="Académico"
                    titulo="Educación"
                    descripcion="Estudios, títulos y formación complementaria."
                />

                <ol className="timeline">
                    {EDUCATION.map((item) => (
                        <TimelineItem key={item.id} item={item} icono="graduation" />
                    ))}
                </ol>
            </div>
        </section>
    );
}

export default Education;
