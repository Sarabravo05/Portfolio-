import SilkBackground from "../components/SilkBackground";
import Icon from "../components/Icon";
import { SITE } from "../data/site";
import "../styles/hero.css";

function Hero() {
    return (
        <section className="hero" id="inicio">
            {/* Fondo animado: capa z-index 0, sin eventos de ratón */}
            <SilkBackground />

            <div className="hero-contenido">
                <span className="hero-etiqueta">
                    <span className="estado-punto"></span>
                    Frontend Developer
                </span>

                <h1>
                    Hola, soy <span>{SITE.name}.</span>
                </h1>

                <p className="hero-descripcion">
                    Desarrollo experiencias web modernas combinando
                    creatividad, diseño y tecnología. Me gusta crear
                    soluciones funcionales y cuidar cada detalle.
                </p>

                <div className="hero-botones">
                    <a href="#proyectos" className="boton-principal">
                        Ver proyectos
                    </a>

                    <a href={SITE.cv} className="boton-secundario" download>
                        <Icon name="download" />
                        Descargar CV
                    </a>
                </div>
            </div>

            <div className="hero-scroll">
                <span aria-hidden="true"></span>
                Desplázate para descubrir
            </div>
        </section>
    );
}

export default Hero;
