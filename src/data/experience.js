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
    description: "Desarrollé módulos bancarios con React, Tailwind CSS y shadcn/ui bajo una arquitectura de microfrontends, siguiendo los requerimientos e historias de usuario. Durante el desarrollo, mitigué problemas de prop drilling proponiendo Context API para simplificar el flujo de datos sin añadir dependencias externas. Finalmente, participé en su despliegue en entornos de desarrollo con OpenShift.",
    technologies: ["React", "OpenShift", "shadcn/ui", "i18n", "Tailwind CSS"]
  },
  {
    title: "Software Engineer",
    company: "Compusur",
    image: compusurLogo,
    startDate: new Date("2026-07-01"),
    endDate: new Date("2026-11-01"),
    workType: "Híbrido",
    description: "Diseñé e implementé el modelo relacional de la base de datos según los requerimientos del negocio y estructuré el frontend bajo una arquitectura por capas para mejorar la separación de responsabilidades y el mantenimiento. En el backend, configuré la autenticación y autorización con Spring Security para controlar el acceso con base en los permisos de cada usuario. Por último, desplegué el sistema de forma desacoplada en la nube utilizando Vercel (frontend), Render (backend), Neon (base de datos) y Cloudflare R2 (almacenamiento de objetos).",
    technologies: ["React", "MUI", "Resend", "Spring Framework", "PostgreSQL", "Vercel", "Neon", "Render", "Cloudflare"]
  },
  {
    title: "Full Stack Developer",
    company: "Innovatech21",
    startDate: new Date("2026-02-01"),
    endDate: new Date("2026-10-01"),
    workType: "Freelancer",
    description: "Participé en el desarrollo de un sistema con Next.js para la trazabilidad del mantenimiento de unidades de transporte, utilizando Supabase (PostgreSQL) para la persistencia de datos. Colaboré con el cliente en la definición de requerimientos y la toma de decisiones clave. Adicionalmente, migré un sistema en producción de una infraestructura local a la nube con Vercel, Render, Neon y Cloudflare R2.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Cloudflare", "Tailwind CSS", "React"]
  },
  {
    title: "Software Engineer",
    company: "Compusur",
    image: compusurLogo,
    startDate: new Date("2025-12-22"),
    endDate: new Date("2026-06-27"),
    workType: "Presencial",
    description: "Diseñé prototipos de baja y alta fidelidad en Figma alineados a las necesidades del negocio y desarrollé el frontend responsivo con React y Material UI. Optimicé pantallas con tiempos de carga de hasta 2 minutos mediante paginación y reducción del volumen de datos transferidos, y desplegué la aplicación con Apache HTTP Server en la red privada de la empresa sin acceso a internet.",
    technologies: ["React", "JavaScript", "MUI", "Figma", "Apache HTTP Server", "Internet Information Services (IIS)"]
  },
  {
    title: "Full Stack Developer",
    company: "Innovatech21",
    startDate: new Date("2024-12-15"),
    endDate: new Date("2025-09-26"),
    workType: "Freelancer",
    description: "Participé en el análisis de requerimientos y procesos de negocio, desarrollando interfaces y funcionalidades frontend con React. Además, diseñé e implementé un módulo de generación dinámica de reportes con PostgreSQL, complementado con reportes predefinidos alineados a las necesidades operativas del sistema.",
    technologies: ["Spring Framework", "PostgreSQL", "React", "JavaScript", "Java", "MUI", "Apache HTTP Server"]
  },
  {
    title: "Database Manager",
    company: "INIFAP",
    image: inifapLogo,
    startDate: new Date("2024-06-01"),
    endDate: new Date("2024-12-01"),
    workType: "Presencial",
    description: "Analicé procesos y requerimientos para diseñar e implementar el modelo relacional de la base de datos, desarrollando funciones y procedimientos en PostgreSQL alineados a las reglas del negocio. También construí el módulo de autenticación de usuarios en Java, integrándolo con la base de datos para crear y asignar permisos de forma dinámica.",
    technologies: ["Java", "PostgreSQL"]
  }
]
