import { useLayoutEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import Footer from "./components/Footer";
import useReveal from "./hooks/useReveal";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

function Aplicacion() {
    const location = useLocation();

    useReveal(location.pathname);

    /* En la carga inicial con ancla se salta al destino sin animación:
        evita capturas/pintados a medias y mejora la experiencia al
        compartir un enlace directo a una sección. */
    const primeraCarga = useRef(true);

    /* useLayoutEffect: el salto ocurre antes del primer pintado, así
       la primera imagen ya refleja la sección de destino. */
    useLayoutEffect(() => {
        const id = location.hash.replace(/^#/, "");
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const suave = !reduce && !primeraCarga.current;
        primeraCarga.current = false;

        if (id) {
            const destino = document.getElementById(id);

            if (destino) {
                if (suave) {
                    destino.scrollIntoView({ behavior: "smooth", block: "start" });
                } else {
                    // Salto instantáneo: respeta el margen del header fijo
                    const margen =
                        parseFloat(getComputedStyle(destino).scrollMarginTop) || 0;
                    const y =
                        destino.getBoundingClientRect().top + window.scrollY - margen;

                    window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
                }
                return;
            }
        }

        window.scrollTo({ top: 0, behavior: "auto" });
    }, [location]);

    return (
        <>
            <SiteHeader />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/proyectos/:slug" element={<ProjectDetail />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>

            <Footer />
        </>
    );
}

function App() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Aplicacion />
        </BrowserRouter>
    );
}

export default App;
