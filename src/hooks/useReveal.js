import { useEffect } from "react";

/* ==========================================================
   Revelado suave de elementos al entrar en pantalla
   ----------------------------------------------------------
   Se ejecuta en el montaje y en cada cambio de ruta para
   recoger los elementos nuevos. Con prefers-reduced-motion
   todo se muestra directamente, sin animación.
   ========================================================== */

const REDUCED = "(prefers-reduced-motion: reduce)";

function useReveal(dependencia) {
    useEffect(() => {
        const elementos = document.querySelectorAll(".reveal:not(.reveal--visible)");
        if (!elementos.length) return undefined;

        if (window.matchMedia(REDUCED).matches) {
            elementos.forEach((elemento) => elemento.classList.add("reveal--visible"));
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entradas) => {
                entradas.forEach((entrada) => {
                    if (!entrada.isIntersecting) return;
                    entrada.target.classList.add("reveal--visible");
                    observer.unobserve(entrada.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
        );

        elementos.forEach((elemento) => observer.observe(elemento));
        return () => observer.disconnect();
    }, [dependencia]);
}

export default useReveal;
