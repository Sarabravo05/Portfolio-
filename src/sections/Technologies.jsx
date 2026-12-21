import Marquee from "../components/Marquee";
import SectionTitle from "../components/SectionTitle";
import { TECHNOLOGIES } from "../data/technologies";
import "../styles/technologies.css";

/* ==========================================================
   Barra infinita de tecnologías
   ========================================================== */

function Technologies() {
    return (
        <section className="seccion tecnologias" id="tecnologias" aria-labelledby="tecnologias-titulo">
            <div className="contenedor">
                <SectionTitle
                    id="tecnologias-titulo"
                    etiqueta="Stack"
                    titulo="Tecnologías"
                    descripcion="Las herramientas con las que construyo interfaces rápidas, accesibles y mantenibles."
                />
            </div>

            <Marquee items={TECHNOLOGIES} />
        </section>
    );
}

export default Technologies;
