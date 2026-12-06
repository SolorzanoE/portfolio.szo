import inventoryImage from "@/assets/projects/inventory-image.webp";
import serviicyImage from "@/assets/projects/serviicy-image.webp"
import cacaoImage from "@/assets/projects/cacao-image.webp"
import meentImage from "@/assets/projects/meent-image.webp"

/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} description
 * @property {string} image
 * @property {string[]} technologies
 * @property {string} [repoUrl]
 * @property {string} [demoUrl]
 * @property {"contain"|"cover"} [imageFit]
 */

/** @type {Project[]} */
export const project = [
  {
    title: "MeenT",
    description: "Sistema para la gestión, personalización y envío de invitaciones digitales para eventos especiales con confirmación de pases en tiempo real.",
    image: meentImage,
    technologies: ["Astro", "React", "TypeScript", "MongoDB", "Vite", "Tailwind CSS", "shadcn/ui"],
    demoUrl: "https://meent.vercel.app"
  },
  {
    title: "Serviicy",
    description: "Sistema gestor de pólizas de usuarios, orientado al soporte de servicios.",
    image: serviicyImage,
    technologies: ["Spring Framework", "PostgreSQL", "TypeScript", "React", "Vite", "MUI"],
    demoUrl: "https://serviicy.vercel.app"
  },
  {
    title: "Inventory-Qi",
    description: "Sistema de consulta y monitoreo de existencias, diseñado para la visualización de datos provenientes de CONTPAQi® Comercial.",
    image: inventoryImage, 
    technologies: ["React", "JavaScript", "MUI", "Vite", "C#", "ASP.NET"],
    repoUrl: "https://github.com/SolorzanoE/inventory-qi"
  },
  {
    title: "Data tracking Cacao",
    description: "Sistema de gestión de variables para la trazabilidad del proceso de poscosecha del cacao.",
    image: cacaoImage,
    technologies: ["Java", "PostgreSQL"],
  }
]
