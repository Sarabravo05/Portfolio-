import { Link } from "react-router-dom";
import Icon from "./Icon";
import { SITE, SOCIAL_LINKS } from "../data/site";
import "../styles/footer.css";

const FOOTER_LINKS = [
    { label: "Inicio", to: "/#inicio" },
    { label: "Sobre mí", to: "/#sobre-mi" },
    { label: "Proyectos", to: "/#proyectos" },
    { label: "Educación", to: "/#educacion" },
    { label: "Experiencia", to: "/#experiencia" },
    { label: "Skills", to: "/#skills" },
    { label: "Contacto", to: "/#contacto" },
];

const ICONO_SOCIAL = { email: "mail", github: "github", linkedin: "linkedin" };

function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer-crear">
                <Link className="site-footer-logo" to="/#inicio">
                    {SITE.name}
                    <span>.</span>
                </Link>
                <p>
                    Desarrollo interfaces web modernas, accesibles y responsive
                    combinando diseño y funcionalidad.
                </p>
            </div>

            <nav className="site-footer-nav" aria-label="Navegación del pie">
                <h2>Navegación</h2>
                <ul>
                    {FOOTER_LINKS.map((link) => (
                        <li key={link.to}>
                            <Link to={link.to}>{link.label}</Link>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="site-footer-social">
                <h2>Enlaces</h2>
                <ul>
                    {SOCIAL_LINKS.map((red) => (
                        <li key={red.id}>
                            <a
                                href={red.href}
                                target={red.external ? "_blank" : undefined}
                                rel={red.external ? "noreferrer noopener" : undefined}
                            >
                                <Icon name={ICONO_SOCIAL[red.id]} />
                                <span>{red.label}</span>
                                {red.external ? <Icon name="external" className="icon-mini" /> : null}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <p className="site-footer-copy">
                © {new Date().getFullYear()} {SITE.copyrightName}. Todos los derechos reservados.
            </p>
        </footer>
    );
}

export default Footer;
