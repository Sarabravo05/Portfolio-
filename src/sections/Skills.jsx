import SectionTitle from "../components/SectionTitle";
import SkillGroup from "../components/SkillGroup";
import { SKILL_CATEGORIES } from "../data/skills";
import "../styles/skills.css";

/* ==========================================================
   Skills agrupadas: Frontend, Backend, Bases de datos,
   Herramientas
   ========================================================== */

function Skills() {
    return (
        <section className="seccion skills" id="skills" aria-labelledby="skills-titulo">
            <div className="contenedor">
                <SectionTitle
                    id="skills-titulo"
                    etiqueta="Herramientas"
                    titulo="Skills"
                    descripcion="Tecnologías y herramientas organizadas por área de trabajo."
                />

                <div className="skills-rejilla">
                    {SKILL_CATEGORIES.map((category) => (
                        <SkillGroup key={category.id} category={category} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
