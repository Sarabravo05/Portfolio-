import Hero from "../sections/Hero";
import ProfessionalInfo from "../sections/ProfessionalInfo";
import Technologies from "../sections/Technologies";
import About from "../sections/About";
import Experience from "../sections/Experience";
import Projects from "../sections/Projects";
import Education from "../sections/Education";
import Skills from "../sections/Skills";
import Contact from "../sections/Contact";

/* ==========================================================
   Página de inicio: todas las secciones en orden
   ========================================================== */

function Home() {
    return (
        <>
            <Hero />
            <ProfessionalInfo />
            <Technologies />
            <About />
            <Experience />
            <Projects />
            <Education />
            <Skills />
            <Contact />
        </>
    );
}

export default Home;
