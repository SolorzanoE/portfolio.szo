import compusurLogo from "@/assets/experience/compusur.webp"
import inifapLogo from "@/assets/experience/inifap.webp"
import itmLogo from "@/assets/experience/itm.webp"

/**
 * @typedef {"Remoto" | "Híbrido" | "Presencial" | "Freelancer"} WorkType
 *
 * @typedef {Object} Experience
 * @property {string} title
 * @property {string} company
 * @property {string} [image]
 * @property {Date} startDate
 * @property {Date} [endDate]
 * @property {WorkType} workType
 * @property {string} [description]
 * @property {string[]} technologies
 */

/** @type {Experience[]} */
export const experience = [
  {
    title: "Web Developer",
    company: "Information & Technology Management",
    image: itmLogo,
    startDate: new Date("2026-07-01"),
    workType: "Remoto",
    technologies: ["React", "OpenShift", "shadcn/ui", "i18n", "Tailwind CSS"]
  },
  {
    title: "Software Engineer",
    company: "Compusur",
    image: compusurLogo,
    startDate: new Date("2026-07-01"),
    endDate: new Date("2026-11-01"),
    workType: "Híbrido",
    technologies: ["React", "MUI", "Resend", "Spring Framework", "PostgreSQL", "Vercel", "Neon", "Render"]
  },
  {
    title: "Full Stack",
    company: "Innovatech21",
    startDate: new Date("2026-02-01"),
    endDate: new Date("2026-10-01"),
    workType: "Freelancer",
    technologies: ["Next.js", "TypeScript", "Supabase", "Cloudflare", "Tailwind CSS"]
  },
  {
    title: "Software Engineer",
    company: "Compusur",
    image: compusurLogo,
    startDate: new Date("2025-12-22"),
    endDate: new Date("2026-06-27"),
    workType: "Presencial",
    description: "Diseñé prototipos de baja y alta fidelidad con Figma y desarrollé el frontend de una aplicación web responsiva utilizando React y Material UI. También diseñé e implementé el modelo relacional de la base de datos de acuerdo con los requerimientos del negocio, gestionando y analizando la información para asegurar su correcta integración con la aplicación. Asimismo, reduje los tiempos de carga de pantallas que alcanzaban hasta dos minutos mediante la implementación de paginación y la disminución del volumen de datos transferidos. Finalmente, desplegué la aplicación dentro de la red privada de la empresa, sin acceso a internet, utilizando Apache HTTP Server, e implementé mecanismos de autenticación y autorización con Spring Security para restringir el acceso a los recursos según los permisos de cada usuario.",
    technologies: ["React", "JavaScript", "MUI", "Apache HTTP Server", "Internet Information Services (IIS)"]
  },
  {
    title: "Full Stack",
    company: "Innovatech21",
    startDate: new Date("2024-12-15"),
    endDate: new Date("2025-09-26"),
    workType: "Freelancer",
    description: "Desarrollé interfaces y funcionalidades frontend utilizando React, organizando la aplicación mediante una arquitectura por capas para mejorar la separación de responsabilidades y facilitar el mantenimiento del código. También participé en el análisis de requerimientos y procesos del negocio, y diseñé e implementé un módulo de generación dinámica de reportes, además de reportes predefinidos adaptados a las necesidades operativas del sistema.",
    technologies: ["Spring Framework", "PostgreSQL", "React", "JavaScript", "Java", "MUI", "Apache HTTP Server"]
  },
  {
    title: "Database Manager",
    company: "INIFAP",
    image: inifapLogo,
    startDate: new Date("2024-06-01"),
    endDate: new Date("2024-12-01"),
    workType: "Presencial",
    description: "Diseñé e implementé el modelo relacional de la base de datos, desarrollando funciones y procedimientos para administrar y procesar la información de acuerdo con las reglas del negocio. También participé en el análisis de procesos y requerimientos para traducir las necesidades operativas al diseño de la base de datos, asegurando la integridad, organización y disponibilidad de la información utilizada por la aplicación. Además, desarrollé el módulo de autenticación de usuarios.",
    technologies: ["Java", "PostgreSQL"]
  }
]
