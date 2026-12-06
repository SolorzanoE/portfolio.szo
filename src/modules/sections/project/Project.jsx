import { project } from "@/data/project"
import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"
import Masonry from "@mui/lab/Masonry"
import ProjectCard from "./ProjectCard"
import { section } from "@/data/section"
import SectionHeader from "@/components/SectionHeader"
import MotionFade from "@/components/motion/MotionFade"

const Project = () => {
  return (
    <Stack
      id={section.project.id}
      sx={{
        paddingBlock: { xs: 8, md: 14 }
      }}
    >
      <SectionHeader eyebrow="Proyectos" title="Trabajos" italicWord="realizados" />

      <Box>
        <Masonry
          columns={{ xs: 1, sm: 2, md: 3 }}
          spacing={{ xs: 2.5, sm: 2.5, md: 3 }}
          sx={{ width: "auto" }}
        >
          {project.map((data, idx) => (
            <Box key={data.title ?? idx}>
              <MotionFade delay={idx * 0.1}>
                <ProjectCard data={data} />
              </MotionFade>
            </Box>
          ))}
        </Masonry>
      </Box>
    </Stack>
  )
}

export default Project
