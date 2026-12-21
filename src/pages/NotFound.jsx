import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import SectionTitle from "../components/SectionTitle";
import "../styles/project-detail.css";

/* Página de ruta desconocida */

function NotFound() {
    return (
        <section className="seccion detalle-vacio">
            <div className="contenedor">
                <SectionTitle
                    id="no-encontrado-titulo"
                    etiqueta="404"
                    titulo="Página no encontrada"
                    descripcion="La dirección que buscas no existe."
                />
                <div className="detalle-vacio-accion">
                    <Link className="boton-principal" to="/#inicio">
                        Volver al inicio
                        <Icon name="arrow" />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default NotFound;
