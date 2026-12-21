/* ==========================================================
   Iconos SVG en línea
   ----------------------------------------------------------
   Sin dependencias externas: set propio monolínea 24×24.
   El trazo hereda `currentColor`, así que cada icono toma
   el color del texto que lo rodea.
   ========================================================== */

const SHIELD = "M4.5 3h15l-1.4 16.2L12 21.5 5.4 19.2 4.5 3z";

/* Texto dentro de un trazo: sin contorno, con el color actual */
const label = (text, size = 8, y = 14.6, weight = 700) => (
    <text
        x="12"
        y={y}
        textAnchor="middle"
        fontSize={size}
        fontWeight={weight}
        fill="currentColor"
        stroke="none"
        fontFamily="inherit"
    >
        {text}
    </text>
);

const ICONS = {
    /* --- Lenguajes y frameworks --- */
    html: (
        <>
            <path d={SHIELD} />
            {label("5", 7.5)}
        </>
    ),
    css: (
        <>
            <path d={SHIELD} />
            {label("3", 7.5)}
        </>
    ),
    js: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="4" />
            {label("JS")}
        </>
    ),
    ts: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="4" />
            {label("TS")}
        </>
    ),
    python: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="4" />
            {label("PY")}
        </>
    ),
    java: (
        <>
            <path d="M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z" />
            <path d="M16 9.5h2.2a2.3 2.3 0 0 1 0 4.6H16" />
            <path d="M3 20.5h14" />
        </>
    ),
    php: (
        <>
            <ellipse cx="12" cy="12" rx="9" ry="6.5" />
            <text
                x="12"
                y="14.8"
                textAnchor="middle"
                fontSize="7"
                fontWeight="700"
                fill="currentColor"
                stroke="none"
                fontFamily="inherit"
            >
                php
            </text>
        </>
    ),
    react: (
        <>
            <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </>
    ),
    next: (
        <>
            <circle cx="12" cy="12" r="9" />
            {label("N", 9, 15.2, 600)}
        </>
    ),
    tailwind: (
        <>
            <path d="M3 12.5c1.8-4.5 4.6-4.5 7.4-1.5 1.7 1.8 3.3 2.6 4.9 2.4" />
            <path d="M3 17.5c1.8-4.5 4.6-4.5 7.4-1.5 1.7 1.8 3.3 2.6 4.9 2.4" />
            <path d="M14 7c1.5-1.8 3.1-2.6 4.7-2.4 1.4.2 2.4 1.2 3.3 3.4" />
        </>
    ),
    bootstrap: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="4" />
            {label("B", 9.5, 15.5)}
        </>
    ),
    sass: (
        <>
            <circle cx="12" cy="12" r="9" />
            {label("S", 10, 15.6, 600)}
        </>
    ),

    /* --- Backend --- */
    node: (
        <>
            <path d="M12 2.6l8.2 4.7v9.4L12 21.4l-8.2-4.7V7.3z" />
            <path d="M9.6 9.4v5.2c0 .9.7 1.6 1.6 1.6h.9c.9 0 1.6-.7 1.6-1.6" />
        </>
    ),
    express: (
        <>
            <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
            <path d="M7.5 9.5L10.5 12l-3 2.5" />
            <path d="M13 15h4" />
        </>
    ),
    api: (
        <>
            <path d="M8.5 5L4 12l4.5 7" />
            <path d="M15.5 5L20 12l-4.5 7" />
            <path d="M13.5 4.5l-3 15" />
        </>
    ),

    /* --- Bases de datos --- */
    mysql: (
        <>
            <ellipse cx="12" cy="6" rx="7.5" ry="3" />
            <path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
            <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
        </>
    ),
    postgres: (
        <>
            <ellipse cx="12" cy="6" rx="7.5" ry="3" />
            <path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
            <path d="M9 10.5v4M9 14.5h1.5" />
        </>
    ),
    mongo: (
        <>
            <path d="M12 21c-4-3.2-6.2-6.8-6.2-10.4A6.2 6.2 0 0 1 12 4.4a6.2 6.2 0 0 1 6.2 6.2c0 3.6-2.2 7.2-6.2 10.4z" />
            <path d="M12 21V8.5" />
        </>
    ),
    firebase: (
        <>
            <path d="M12 2.8c2.9 4 4.8 6.2 4.8 9a4.8 4.8 0 1 1-9.6 0c0-1.5.7-2.9 1.9-3.9.2 1 .8 1.7 1.5 2 0-2.5.5-4.8 1.4-7.1z" />
            <path d="M12 21c-2.6-1.4-4-3.3-4-5.4" />
        </>
    ),

    /* --- Herramientas --- */
    git: (
        <>
            <path d="M6 4v10" />
            <circle cx="6" cy="17" r="2.6" />
            <circle cx="18" cy="7" r="2.6" />
            <path d="M18 9.6c0 5-4.5 6.4-9.5 7.4" />
        </>
    ),
    github: (
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5.1 5.1 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5.1 5.1 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
    ),
    linkedin: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <text
                x="12"
                y="16.2"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="currentColor"
                stroke="none"
                fontFamily="inherit"
            >
                in
            </text>
        </>
    ),
    vscode: (
        <>
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <path d="M7.5 9.5L10 12l-2.5 2.5" />
            <path d="M12.5 15h4" />
        </>
    ),
    figma: (
        <>
            <path d="M6 3l13 6.6-5.8 1.9L11.5 19 6 3z" />
            <path d="M6 3l5.7 14.5" />
        </>
    ),
    docker: (
        <>
            <rect x="4" y="11" width="3.6" height="3.6" />
            <rect x="8.6" y="11" width="3.6" height="3.6" />
            <rect x="13.2" y="11" width="3.6" height="3.6" />
            <rect x="8.6" y="6.4" width="3.6" height="3.6" />
            <path d="M2.5 16.2c1.6 3.1 4.8 4.8 9.2 4.8 4 0 7.2-1.6 8.8-4.8" />
        </>
    ),
    linux: (
        <>
            <ellipse cx="12" cy="13" rx="5.6" ry="7.6" />
            <circle cx="10" cy="10" r="0.9" fill="currentColor" stroke="none" />
            <circle cx="14" cy="10" r="0.9" fill="currentColor" stroke="none" />
            <path d="M9.5 20.2L8 22.4M14.5 20.2L16 22.4" />
        </>
    ),
    npm: (
        <>
            <path d="M3 7.6l9-4.6 9 4.6v8.8L12 21l-9-4.6z" />
            <path d="M3 7.6l9 4.8 9-4.8" />
            <path d="M12 12.4V21" />
        </>
    ),
    vite: (
        <>
            <path d="M12.5 2.5L4 14h6.2l-1.2 7.5L19 9.5h-6.4z" />
        </>
    ),
    postman: (
        <>
            <path d="M21 3.5L3 10.8l6.6 2.9L21 3.5z" />
            <path d="M9.6 13.7L12.2 21 21 3.5" />
        </>
    ),

    /* --- Interfaz / utilidades --- */
    code: <path d="M8.5 6L4 12l4.5 6M15.5 6L20 12l-4.5 6" />,
    mail: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="M3.8 7.2L12 13l8.2-5.8" />
        </>
    ),
    location: (
        <>
            <path d="M12 21c4-4.4 6-7.7 6-10.5a6 6 0 1 0-12 0C6 13.3 8 16.6 12 21z" />
            <circle cx="12" cy="10.4" r="2.3" />
        </>
    ),
    calendar: (
        <>
            <rect x="3" y="5" width="18" height="16" rx="2.5" />
            <path d="M8 3v4M16 3v4M3 10h18" />
        </>
    ),
    briefcase: (
        <>
            <rect x="3" y="7.5" width="18" height="12.5" rx="2.5" />
            <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" />
            <path d="M3 12.5h18" />
        </>
    ),
    download: (
        <>
            <path d="M12 3.5v11.5" />
            <path d="M7.5 10.5L12 15l4.5-4.5" />
            <path d="M4.5 19.5h15" />
        </>
    ),
    arrow: <path d="M4.5 12h14M13 6.5l6 5.5-6 5.5" />,
    external: (
        <>
            <path d="M14 4h6v6" />
            <path d="M20 4l-8.5 8.5" />
            <path d="M18.5 14.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5h4.5" />
        </>
    ),
    check: <path d="M4.5 12.5l5 5 10-11" />,
    send: (
        <>
            <path d="M21 3.5L3 10.8l6.6 2.9L21 3.5z" />
            <path d="M9.6 13.7L12.2 21 21 3.5" />
        </>
    ),
    info: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5.5" />
            <path d="M12 7.6v.1" />
        </>
    ),
    graduation: (
        <>
            <path d="M3 9.2L12 4.5l9 4.7-9 4.7z" />
            <path d="M7 11.9V16c0 1.7 2.2 3 5 3s5-1.3 5-3v-4.1" />
            <path d="M20.6 9.6v5.2" />
        </>
    ),
    image: (
        <>
            <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
            <circle cx="8.8" cy="9.6" r="1.7" />
            <path d="M4 17l5-5 4.5 4.5L16.5 13l3.5 3.5" />
        </>
    ),
    star: <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L12 16.9l-5.3 2.7 1.1-5.8-4.3-4.1 5.9-.8z" />,
};

function Icon({ name, className = "", size }) {
    const glyph = ICONS[name] ?? ICONS.code;

    return (
        <svg
            className={`icon${className ? ` ${className}` : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            style={size ? { width: size, height: size } : undefined}
        >
            {glyph}
        </svg>
    );
}

export default Icon;
