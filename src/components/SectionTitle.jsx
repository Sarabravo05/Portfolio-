import "../styles/section-common.css";

/* ==========================================================
   Titular reutilizable de sección
   ----------------------------------------------------------
   etiqueta   → pequeño rótulo superior
   titulo     → h2 de la sección
   descripcion → párrafo de apoyo (opcional)
   ========================================================== */

function SectionTitle({ etiqueta, titulo, descripcion, id }) {
    return (
        <div className="seccion-titular reveal">
            <span className="seccion-etiqueta">{etiqueta}</span>
            <h2 id={id}>{titulo}</h2>
            {descripcion ? <p className="seccion-descripcion">{descripcion}</p> : null}
        </div>
    );
}

export default SectionTitle;
