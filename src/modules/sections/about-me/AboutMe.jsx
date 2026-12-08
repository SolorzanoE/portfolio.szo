import SectionHeader from "@/components/SectionHeader"
import { section } from "@/data/section"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import FormatQuoteIcon from "@mui/icons-material/FormatQuote"
import { useDesignSystem } from "@/context/DesignSystemContext"
import MotionFade from "@/components/motion/MotionFade"

const AboutMe = () => {
  const { tokens } = useDesignSystem()

  return (
    <Stack
      id={section.aboutMe.id}
      sx={{
        paddingBlock: { xs: 8, md: 14 }
      }}
    >
      <SectionHeader eyebrow="Sobre mí" title="Mi" italicWord="historia" />

      <MotionFade delay={0.1}>
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={3}>
              <Typography
                sx={{
                  color: tokens.secondaryInk,
                  fontSize: { xs: tokens.typography.size.body, md: tokens.typography.size.bodyLarge },
                  lineHeight: 1.75
                }}
              >
                Ingeniero de Software <strong style={{ color: tokens.primaryInk }}>(+2 años de experiencia)</strong> especializado en aplicaciones web y móviles, basadas en arquitecturas orientadas a servicios.
              </Typography>

              <Typography
                sx={{
                  color: tokens.secondaryInk,
                  fontSize: { xs: tokens.typography.size.body, md: tokens.typography.size.bodyLarge },
                  lineHeight: 1.75
                }}
              >
                A lo largo de mi formación, he consolidado mi perfil técnico y de liderazgo participando activamente en 
                hackatones de alto nivel organizados por <strong style={{ color: tokens.primaryInk }}>Enactus y Apple</strong>.
              </Typography>

              <Typography
                sx={{
                  color: tokens.secondaryInk,
                  fontSize: { xs: tokens.typography.size.body, md: tokens.typography.size.bodyLarge },
                  lineHeight: 1.75
                }}
              >
                Cuento con experiencia práctica como <strong style={{ color: tokens.primaryInk }}>Desarrollador de Software</strong>, 
                colaborando de forma externa con empresas en la toma de decisiones técnicas, 
                la traducción de modelos de negocio a soluciones tecnológicas y el desarrollo de 
                productos en entornos ágiles.
              </Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                position: "relative",
                padding: { xs: 3, md: 4 },
                borderRadius: tokens.layout.radius.lg,
                border: "1px solid",
                borderColor: tokens.border,
                bgcolor: tokens.surface,
                overflow: "hidden",
              }}
            >
              <FormatQuoteIcon
                sx={{
                  position: "absolute",
                  top: 10,
                  right: 14,
                  fontSize: 52,
                  color: tokens.quote.iconColor,
                  opacity: tokens.quote.iconOpacity
                }}
              />
              <Stack spacing={2.5} sx={{ position: "relative" }}>
                <Typography
                  sx={{
                    fontFamily: tokens.typography.family.editorial,
                    fontStyle: "italic",
                    fontSize: { xs: "1.65rem", md: "2rem" },
                    fontWeight: 400,
                    lineHeight: 1.25,
                    letterSpacing: "-0.01em",
                    color: tokens.primaryInk
                  }}
                >
                The beginning of something great.
                </Typography>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </MotionFade>
    </Stack>
  )
}

export default AboutMe
