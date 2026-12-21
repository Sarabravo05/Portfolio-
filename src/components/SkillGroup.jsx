import Icon from "./Icon";
import "../styles/skills.css";

/* ==========================================================
   Categoría de habilidades (Frontend, Backend, …)
   ========================================================== */

function SkillGroup({ category }) {
    return (
        <article className="skill-grupo reveal">
            <h3>{category.title}</h3>

            <ul className="skill-lista">
                {category.skills.map((skill) => (
                    <li className="skill-chip" key={skill.id}>
                        <Icon name={skill.id} />
                        <span>{skill.name}</span>
                    </li>
                ))}
            </ul>
        </article>
    );
}

export default SkillGroup;
