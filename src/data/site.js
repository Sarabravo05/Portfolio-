export const SITE = {
    name: "Sara",
    role: "Frontend Developer",
    location: "Madrid, Spain",

    email: "sara.braher@gmail.com",
    github: "https://github.com/Sarabravo05",
    linkedin: "https://www.linkedin.com/in/sara-bravo-herranz/",
    githubUser: "sarabravo05",

    /* Coloca el archivo en public/cv/CV.pdf */
    cv: "/cv/CV.pdf",

    /* Coloca la foto en public/foto-perfil.jpg */
    photo: "/foto-perfil.jpg",

    copyrightName: "Sara",
};

export const SOCIAL_LINKS = [
    { id: "email", label: "Email", href: `mailto:${SITE.email}` },
    { id: "github", label: "GitHub", href: SITE.github, external: true },
    { id: "linkedin", label: "LinkedIn", href: SITE.linkedin, external: true },
];
