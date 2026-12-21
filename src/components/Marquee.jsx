import Icon from "./Icon";
import "../styles/marquee.css";

/* ==========================================================
   Marquee infinito
   ----------------------------------------------------------
   Se pintan dos grupos idénticos y se desplaza un -50%:
   al terminar, el segundo grupo ocupa exactamente el lugar
   del primero y el reinicio es invisible (sin saltos).
   ========================================================== */

function Marquee({ items, duracion = 42 }) {
    const grupo = (oculto) => (
        <ul className="marquee-grupo" aria-hidden={oculto || undefined}>
            {items.map((item) => (
                <li className="marquee-chip" key={`${item.id}-${oculto ? "b" : "a"}`}>
                    <Icon name={item.id} />
                    <span>{item.name}</span>
                </li>
            ))}
        </ul>
    );

    return (
        <div className="marquee">
            <div
                className="marquee-pista"
                style={{ animationDuration: `${duracion}s` }}
            >
                {grupo(false)}
                {grupo(true)}
            </div>
        </div>
    );
}

export default Marquee;
