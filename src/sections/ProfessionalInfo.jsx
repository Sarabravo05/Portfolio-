import Icon from "../components/Icon";
import SectionTitle from "../components/SectionTitle";
import { SITE } from "../data/site";
import "../styles/professional-info.css";

/* ==========================================================
   Información profesional (4 datos)
   ========================================================== */

const DETALLES = [
    {
        id: "rol",
        icono: "code",
        rotulo: "Rol",
        valor: SITE.role,
    },
    {
        id: "ubicacion",
        icono: "location",
        rotulo: "Ubicación",
        valor: SITE.location,
    },
    {
        id: "enfoque",
        icono: "star",
        rotulo: "Enfoque",
        valor:
            "Desarrollo interfaces web modernas, accesibles y responsive, combinando diseño y funcionalidad.",
    },
    {
        id: "disponibilidad",
        icono: "check",
        rotulo: "Disponibilidad",
        valor: "Disponible para nuevas oportunidades.",
        destacado: true,
    },
];

function ProfessionalInfo() {
    return (
        <section className="seccion perfil" id="perfil" aria-labelledby="perfil-titulo">
            <div className="contenedor">
                <SectionTitle
                    id="perfil-titulo"
                    etiqueta="Perfil profesional"
                    titulo="Información profesional"
                />

                <ul className="perfil-lista">
                    {DETALLES.map((detalle) => (
                        <li
                            className={`perfil-tarjeta reveal${detalle.destacado ? " perfil-tarjeta--activo" : ""}`}
                            key={detalle.id}
                        >
                            <span className="perfil-icono" aria-hidden="true">
                                <Icon name={detalle.icono} />
                            </span>
                            <div>
                                <h3>{detalle.rotulo}</h3>
                                <p>{detalle.valor}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default ProfessionalInfo;
