import ContactForm from "../components/ContactForm";
import Icon from "../components/Icon";
import SectionTitle from "../components/SectionTitle";
import { SITE, SOCIAL_LINKS } from "../data/site";
import "../styles/contact.css";

/* ==========================================================
   Contacto: datos directos + formulario validado
   ========================================================== */

const ICONO_SOCIAL = { email: "mail", github: "github", linkedin: "linkedin" };

const VALOR = {
    email: SITE.email,
    github: `github.com/${SITE.githubUser}`,
    linkedin: SITE.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
};

function Contact() {
    return (
        <section className="seccion contacto" id="contacto" aria-labelledby="contacto-titulo">
            <div className="contenedor">
                <SectionTitle
                    id="contacto-titulo"
                    etiqueta="Hablemos"
                    titulo="Contacto"
                    descripcion="Cuéntame tu idea, tu vacante o tu proyecto: estaré encantado de responderte."
                />

                <div className="contacto-rejilla">
                    <div className="contacto-info reveal">
                        <h3>Canales directos</h3>
                        <p>
                            Prefieres el contacto directo? Elige el canal que
                            te resulte más cómodo.
                        </p>

                        <ul className="contacto-lista">
                            {SOCIAL_LINKS.map((red) => (
                                <li key={red.id}>
                                    <a
                                        href={red.href}
                                        target={red.external ? "_blank" : undefined}
                                        rel={red.external ? "noreferrer noopener" : undefined}
                                    >
                                        <span className="contacto-lista-icono" aria-hidden="true">
                                            <Icon name={ICONO_SOCIAL[red.id]} />
                                        </span>
                                        <span className="contacto-lista-texto">
                                            <strong>{red.label}</strong>
                                            <small>{VALOR[red.id]}</small>
                                        </span>
                                        <Icon name="arrow" className="contacto-lista-flecha" />
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <p className="contacto-nota">
                            <Icon name="check" />
                            Disponible para nuevas oportunidades · {SITE.location}
                        </p>
                    </div>

                    <ContactForm />
                </div>
            </div>
        </section>
    );
}

export default Contact;
