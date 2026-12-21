    /* ==========================================================
    Proyectos
    ----------------------------------------------------------
    PLACEHOLDERS: sustituye nombre, descripción, tecnologías,
    imágenes y enlaces por los datos reales.

    · image:      null → se muestra una tarjeta decorativa.
            "/projects/mi-proyecto.jpg" → imagen real.
    · screenshots: []  → la página de detalle muestra marcadores.
    · available:  false → se invita a pedir información por
            email o GitHub.
    ========================================================== */

export const PROJECTS = [
    {
        slug: "proyecto-1",
        name: "recetPlan",
        summary: "RecetPlan es una aplicación web de gestión de recetas que permite organizar platos, guardar favoritos y planificar menús semanales de forma sencilla.",
        description: `
        RecetPlan es una aplicación web desarrollada como Trabajo de Fin de Ciclo (TFC) del Grado Superior en Desarrollo de Aplicaciones Web (DAW).\n\n

        El proyecto surge de la necesidad de centralizar y simplificar la organización de recetas y la planificación de comidas, ofreciendo una herramienta práctica e intuitiva para el día a día.

        Muchas personas guardan sus recetas en diferentes lugares y tienen dificultades para organizarlas. RecetPlan busca solucionar este problema reuniendo en una misma plataforma la gestión de recetas, la clasificación por categorías, la búsqueda de platos, los favoritos y la planificación de menús mediante un calendario.

        Me encargué del desarrollo de la aplicación, trabajando en la estructura de la interfaz, la implementación de funcionalidades y la conexión con la base de datos. Desarrollé el registro e inicio de sesión, la gestión de recetas, los favoritos, los filtros de búsqueda y el calendario de planificación.
        `,
        technologies: ["HTML5", "CSS3", "JavaScript", "PHP" , "MySQLite"],
        features: [
            "Gestión de recetas: creación, edición, eliminación y consulta de recetas personalizadas.",
            "Organización por categorías: clasificación de recetas en diferentes categorías, como carnes, pasta, legumbres, cenas o sopas.",
            "Buscador dinámico: búsqueda de recetas en tiempo real mediante palabras clave y filtros por categoría.",
            "Sistema de favoritos: posibilidad de guardar recetas favoritas para acceder a ellas rápidamente.",
            "Calendario semanal: planificación y organización de comidas mediante un calendario compartido.",
            "Registro e inicio de sesión: sistema de autenticación de usuarios para gestionar sus propias recetas.",
            "Acceso para invitados: permite consultar las recetas sin necesidad de registrarse, reservando las acciones de gestión para usuarios autenticados.",
            "Información detallada: cada receta incluye ingredientes, instrucciones de preparación, número de raciones y fecha de creación.",
        ],
        image: "/projects/proyecto-1-hero-recetplan.png",
        screenshots: [
            "/projects/proyecto-1-como-funciona-recetplan.png",
            "/projects/proyecto-1-calendario-recetplan.png",
            "/projects/proyecto-1-grafico-recetplan.png",
            "/projects/proyecto-1-recetas-recetplan.png"
        ],
        available: true,
        links: { github: "https://github.com/tu-usuario/proyecto-1", live: null },
    },
    {
        slug: "proyecto-2",
        name: "El Despacho de Gema",
        summary: "Desarrollo de una página web corporativa para un despacho de abogados, diseñada para presentar sus servicios, transmitir profesionalidad y facilitar el contacto con potenciales clientes.",
        description:
            `El Despacho de Gema es un proyecto de desarrollo web orientado a la creación de la página corporativa de un despacho de abogados, realizado en mis prácticas en ByteRed. El objetivo principal es ofrecer una presencia digital profesional, transmitir confianza y facilitar a los visitantes el acceso a la información sobre el despacho y sus servicios.

            La web cuenta con una estructura organizada e intuitiva que permite conocer mejor el despacho, consultar sus áreas de servicio y encontrar fácilmente los medios de contacto. Se ha trabajado especialmente en el diseño visual, utilizando una identidad gráfica basada en tonos azules, una tipografía elegante y una distribución limpia de los contenidos.

            Me encargué del desarrollo de la interfaz utilizando React, creando componentes reutilizables y adaptando el diseño a diferentes tamaños de pantalla. También trabajé en la navegación entre páginas, los elementos interactivos, el formulario de contacto y distintos aspectos relacionados con la accesibilidad, el posicionamiento SEO y la experiencia de usuario.

            El resultado es una página web corporativa moderna, responsive y orientada a ofrecer una experiencia de navegación clara y profesional.
            `,
        technologies: [
            "React",
            "JavaScript",
            "HTML5",
            "CSS3",
            "React Router",
            "Vite"],
        features: [
            "Diseño web corporativo: interfaz profesional adaptada a la identidad visual del despacho.",
            "Navegación entre páginas: acceso organizado a las diferentes secciones del sitio web.",
            "Menú desplegable de servicios: navegación directa a cada apartado mediante enlaces internos.",
            "Diseño responsive: adaptación de la interfaz a ordenadores, tablets y móviles.",
            "Menú hamburguesa: navegación optimizada para dispositivos móviles.",
            "Formulario de contacto: envío de consultas mediante un formulario con validaciones.",
            "Integración de Google Maps: ubicación del despacho mediante un mapa interactivo.",
            "Componentes reutilizables: estructura desarrollada con React para facilitar el mantenimiento.",
            "Páginas legales: apartados de aviso legal, privacidad y política de cookies.",
            "Optimización SEO: estructura y metadatos orientados a mejorar la visibilidad en buscadores.",
            "Accesibilidad web: mejoras en navegación, etiquetas y atributos accesibles."
        ],
        image: "/projects/proyecto2-hero-despachogema.png",
        screenshots: [
            "/projects/proyecto2-sobremi-despachogema.png",
            "/projects/proyecto2-servicios-despachogema.png",
            "/projects/proyecto2-servicios2-despachogema.png",
            "/projects/proyecto2-form1-despachogema.png",
            "/projects/proyecto2-form-despachogema.png"
        ],
        available: false,
        links: { github: "https://github.com/tu-usuario/proyecto-2", live: null },
    },
    {
        slug: "proyecto-3",
        name: "Suministros Clemente",
        summary: "Desarrollo de una página web corporativa para Suministros Clemente, un establecimiento especializado en alimentación, accesorios y productos para animales. La web presenta sus productos, marcas y servicios, ofreciendo a los clientes información sobre el negocio y sus opciones de contacto.",
        description:
            `Suministros Clemente es un proyecto de desarrollo web orientado a crear la presencia digital de un establecimiento especializado en la venta de suministros para animales, realizado en mis prásticas en ByteRed. El negocio ofrece una amplia variedad de productos, como alimentación, juguetes y accesorios para diferentes animales, entre ellos perros, gatos, ovejas, conejos, gallinas y caballos.

            El objetivo de la página web es presentar el establecimiento, dar a conocer sus productos y marcas, y facilitar que los clientes puedan encontrar información sobre el negocio y ponerse en contacto para resolver dudas o solicitar asesoramiento.

            Me encargué del desarrollo de diferentes secciones de la página, trabajando en la estructura HTML, los estilos CSS y la adaptación responsive. También participé en la organización del proyecto y en el trabajo colaborativo mediante Git y GitHub.

            El resultado es una web corporativa visual, organizada y adaptada a distintos dispositivos, que permite conocer mejor el establecimiento y los productos que ofrece.
            `,
        technologies: 
        [
            "HTML5",
            "CSS3",
            "PHP",
            "JavaScript",
            "Git",
            "GitHub"
        ],
        features: [
            "Página de bienvenida: presentación visual del establecimiento y su actividad.",
            "Catálogo de productos: presentación de diferentes categorías de productos para animales.",
            "Tarjetas de productos: organización visual de los productos mediante bloques informativos.",
            "Sección ¿Por qué nosotros?: presentación de los valores y ventajas del establecimiento.",
            "Carrusel de marcas: visualización de las diferentes marcas disponibles.",
            "Formulario de contacto: espacio para enviar consultas y solicitar información o asesoramiento.",
            "Diseño responsive: adaptación de la web a ordenadores, tablets y dispositivos móviles.",
            "Navegación por secciones: estructura organizada para facilitar el acceso a los contenidos.",
            "Animaciones e interacciones: efectos visuales para mejorar la experiencia de navegación."
        ],
        image: "/projects/proyecto3-hero-clemente.png",
        screenshots: [
            "/projects/proyecto3-sobrenosotros-clemente.png",
            "/projects/proyecto3-snaks-clemente.png",
            "/projects/proyecto3-form-clemente.png",
        ],
        available: true,
        links: { github: "https://github.com/tu-usuario/proyecto-3", live: "https://example.com" },
    },
];

/* Botón "Ver más en GitHub" */
export const GITHUB_PROFILE_URL = "https://github.com/tu-usuario";

export const getProjectBySlug = (slug) =>
    PROJECTS.find((project) => project.slug === slug);
