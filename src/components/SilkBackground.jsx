import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";
import "../styles/silk-background.css";

/* ==========================================================
   Fondo de seda líquida — WebGL / GLSL (OGL)
   ----------------------------------------------------------
   · Pliegues grandes y suaves (domain warping en 2 niveles).
   · Normales por diferencias finitas: sin extensiones WebGL y
     con el relieve real de los pliegues.
   · El ratón deforma y desplaza la onda; al parar, la
     influencia decae y la seda recupera su ritmo natural.
   · En táctil no se registra interacción de puntero.
   · Respeta prefers-reduced-motion (un único fotograma fijo).
   ========================================================== */

const vertexShader = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;

varying vec2 vUv;

void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentShader = /* glsl */ `
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uInfluence;
uniform float uQuality;

varying vec2 vUv;

/* Tamaño de los pliegues: mayor = ondas más grandes y suaves */
const float PATTERN_SCALE = 1.15;

/* Achatado en X: alarga los pliegues como tela drapeada */
const float FIELD_ANISOTROPY = 0.72;

/* Fuerza de la inclinación de la superficie (relieve de los pliegues) */
const float NORMAL_SCALE = 0.40;

/* Paso de las diferencias finitas, en unidades del patrón */
const float GRADIENT_EPS = 0.010;

/* UV -> espacio del patrón */
vec2 toField(vec2 uv, float aspect) {
    vec2 v = (uv - 0.5) * vec2(aspect, 1.0) * PATTERN_SCALE;
    v.x *= FIELD_ANISOTROPY;
    return v;
}

/* ----------------------------------------------------------
   Ruido gradiente 2D
   ---------------------------------------------------------- */
vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
    float b = dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
    float c = dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
    float d = dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    mat2 rotation = mat2(0.80, 0.60, -0.60, 0.80);

    for (int i = 0; i < 4; i++) {
        if (float(i) >= uQuality) break;
        value += amplitude * noise(p);
        p = rotation * p * 2.03;
        amplitude *= 0.5;
    }

    return value;
}

/* ----------------------------------------------------------
   Campo de altura: deformación de dominio en dos niveles.
   Es lo que dibuja los pliegues fluidos de la seda.
   ---------------------------------------------------------- */
float silkField(vec2 p, float t) {
    vec2 q = vec2(
        fbm(p + vec2(0.0, 0.0) + t * 0.055),
        fbm(p + vec2(4.6, 1.9) - t * 0.048)
    );

    vec2 r = vec2(
        fbm(p + 1.5 * q + vec2(1.7, 9.2) + t * 0.072),
        fbm(p + 1.5 * q + vec2(8.3, 2.8) - t * 0.061)
    );

    return fbm(p + 1.9 * r);
}

void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 uv = vUv;

    vec2 p = toField(uv, aspect);
    float t = uTime * 0.42;

    /* ---------- Interacción con el puntero ---------- */
    vec2 m = toField(uMouse, aspect);

    // Desplazamiento global: el tejido sigue al cursor
    p += m * 0.12 * uInfluence;

    vec2 delta = p - m;
    float bump = exp(-dot(delta, delta) * 2.4) * uInfluence;

    /* ---------- Superficie ---------- */
    // Diferencias finitas sobre el campo completo: las normales incluyen
    // la deformación del dominio y no dependen de extensiones WebGL.
    float h  = silkField(p, t);
    float hx = silkField(p + vec2(GRADIENT_EPS, 0.0), t);
    float hy = silkField(p + vec2(0.0, GRADIENT_EPS), t);

    vec2 grad = vec2(hx - h, hy - h) / GRADIENT_EPS;

    // Aporte analítico del abombamiento bajo el cursor
    h += bump * 0.35;
    grad -= delta * bump * 1.68;

    vec3 N = normalize(vec3(-grad.x * NORMAL_SCALE, -grad.y * NORMAL_SCALE, 1.0));
    vec3 V = vec3(0.0, 0.0, 1.0);

    /* ---------- Iluminación ---------- */
    // Luz principal muy rasante, que sigue ligeramente al puntero:
    // deja grandes zonas en negro como en la referencia.
    vec3 L = normalize(vec3(
        -0.62 + (uMouse.x - 0.5) * 0.6 * uInfluence,
         0.58 + (uMouse.y - 0.5) * 0.6 * uInfluence,
         0.30
    ));
    vec3 H = normalize(L + V);

    vec3 L2 = normalize(vec3(0.55, -0.40, 0.55));

    float ndl  = max(dot(N, L), 0.0);
    float ndh  = max(dot(N, H), 0.0);
    float ndl2 = max(dot(N, L2), 0.0);

    float diffuse  = ndl;
    float sheen    = pow(ndh, 14.0);   // brillo sedoso, lóbulo ancho
    float specular = pow(ndh, 70.0);   // reflejo estrecho, blanco
    float fresnel  = pow(1.0 - max(dot(N, V), 0.0), 3.5);

    // Oclusión: los valles caen a negro
    float ao = smoothstep(-0.5, 0.5, h);

    float light = 0.012;               // base casi negra
    light += diffuse * 0.36;
    light += ndl2 * 0.06;
    light += sheen * 0.52;
    light += specular * 1.00;
    light += fresnel * 0.11;

    light *= mix(0.26, 1.0, ao);

    /* ---------- Viñeta y contraste ---------- */
    vec2 vp = (uv - 0.5) * vec2(aspect, 1.0);
    float vignette = 1.0 - smoothstep(0.45, 1.45, length(vp));
    light *= mix(0.50, 1.0, vignette);

    // Curva en S: negros profundos, reflejos intactos
    light = smoothstep(0.0, 1.0, clamp(light, 0.0, 1.0));

    gl_FragColor = vec4(vec3(light * 0.99 + 0.01), 1.0);
}
`;

/* Tiempo congelado para prefers-reduced-motion */
const STATIC_TIME = 12;
/* ms sin mover el ratón antes de dejar de influir en la onda */
const IDLE_DELAY = 180;
/* Suavizado por segundo (independiente de los FPS) */
const EASE = 4.5;

function SilkBackground({ className = "" }) {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");

        /* Tope de píxeles del buffer de dibujado. En pantallas 4K renderizar
           a DPR completo no aporta calidad visible a una onda tan suave,
           pero sí coste. Se recalcula en cada resize. */
        const MAX_BUFFER_PIXELS = 2_600_000;

        const computeDpr = (width, height) => {
            const base = Math.min(
                window.devicePixelRatio || 1,
                touchQuery.matches ? 1 : 1.5
            );

            const area = width * height;
            if (area * base * base <= MAX_BUFFER_PIXELS) return base;

            return Math.max(0.7, Math.sqrt(MAX_BUFFER_PIXELS / area));
        };

        let renderer;

        try {
            renderer = new Renderer({
                alpha: false,
                antialias: false,
                dpr: 1,
                powerPreference: "high-performance",
            });
        } catch (error) {
            console.warn("SilkBackground: WebGL no disponible.", error);
            return;
        }

        const gl = renderer.gl;
        container.appendChild(gl.canvas);

        const uniforms = {
            uTime: { value: STATIC_TIME },
            uResolution: { value: [1, 1] },
            uMouse: { value: [0.5, 0.5] },
            uInfluence: { value: 0 },
            // Menos octavas en táctil: más suave y más barato
            uQuality: { value: touchQuery.matches ? 2 : 3 },
        };

        let mesh = null;

        try {
            const geometry = new Triangle(gl);

            const program = new Program(gl, {
                vertex: vertexShader,
                fragment: fragmentShader,
                uniforms,
            });

            mesh = new Mesh(gl, { geometry, program });
        } catch (error) {
            console.warn("SilkBackground: no se pudo compilar el shader.", error);

            if (gl.canvas.parentNode === container) {
                container.removeChild(gl.canvas);
            }
            gl.getExtension("WEBGL_lose_context")?.loseContext();
            return;
        }

        /* ---------- Estado de animación ---------- */
        let frameId = 0;
        let running = false;
        let inView = true;
        let pageVisible = !document.hidden;

        let elapsed = STATIC_TIME;
        let lastTime = 0;

        let mouseX = 0.5;
        let mouseY = 0.5;
        let targetX = 0.5;
        let targetY = 0.5;

        let influence = 0;
        let targetInfluence = 0;
        let lastPointerMove = -Infinity;

        const draw = () => {
            uniforms.uTime.value = elapsed;
            uniforms.uMouse.value = [mouseX, mouseY];
            uniforms.uInfluence.value = influence;
            renderer.render({ scene: mesh });
        };

        const resize = () => {
            const width = container.clientWidth;
            const height = container.clientHeight;
            if (!width || !height) return;

            renderer.dpr = computeDpr(width, height);
            renderer.setSize(width, height);
            // Píxeles reales del framebuffer (dependen del DPR aplicado)
            uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
        };

        const shouldRun = () =>
            !motionQuery.matches && inView && pageVisible;

        const stop = () => {
            running = false;
            cancelAnimationFrame(frameId);
        };

        const loop = (now) => {
            if (!running) return;

            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            elapsed += dt;

            // Si el ratón deja de moverse, la influencia decae a 0
            if (now - lastPointerMove > IDLE_DELAY) targetInfluence = 0;

            const ease = 1 - Math.exp(-dt * EASE);
            mouseX += (targetX - mouseX) * ease;
            mouseY += (targetY - mouseY) * ease;
            influence += (targetInfluence - influence) * ease;

            draw();
            frameId = requestAnimationFrame(loop);
        };

        const start = () => {
            if (running || !shouldRun()) return;
            running = true;
            lastTime = performance.now();
            frameId = requestAnimationFrame(loop);
        };

        const sync = () => {
            if (shouldRun()) {
                start();
            } else {
                stop();
                if (motionQuery.matches) draw();
            }
        };

        /* ---------- Eventos ---------- */
        const handlePointerMove = (event) => {
            if (!inView || event.pointerType === "touch") return;

            const rect = container.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const x = (event.clientX - rect.left) / rect.width;
            const y = 1 - (event.clientY - rect.top) / rect.height;

            targetX = x;
            targetY = y;
            targetInfluence =
                x >= -0.1 && x <= 1.1 && y >= -0.1 && y <= 1.1 ? 1 : 0;
            lastPointerMove = performance.now();
        };

        const handlePointerLeave = () => {
            targetInfluence = 0;
        };

        const handleVisibility = () => {
            pageVisible = !document.hidden;
            sync();
        };

        const handleIntersection = ([entry]) => {
            inView = entry.isIntersecting;
            sync();
        };

        const handleResize = () => {
            resize();
            if (!running && motionQuery.matches) draw();
        };

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        document.addEventListener("pointerleave", handlePointerLeave);
        document.addEventListener("visibilitychange", handleVisibility);
        motionQuery.addEventListener("change", sync);

        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(container);

        const intersectionObserver = new IntersectionObserver(handleIntersection, {
            threshold: 0,
        });
        intersectionObserver.observe(container);

        /* ---------- Arranque ---------- */
        resize();
        sync();

        return () => {
            stop();

            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("pointerleave", handlePointerLeave);
            document.removeEventListener("visibilitychange", handleVisibility);
            motionQuery.removeEventListener("change", sync);

            if (gl.canvas.parentNode === container) {
                container.removeChild(gl.canvas);
            }

            // Libera de golpe todos los recursos GPU del contexto
            gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
    }, []);

    return (
        <div
            className={`silk-background${className ? ` ${className}` : ""}`}
            ref={containerRef}
            aria-hidden="true"
        />
    );
}

export default SilkBackground;
