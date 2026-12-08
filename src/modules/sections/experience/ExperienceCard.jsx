import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import Paper from "@mui/material/Paper"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import MapsHomeWorkOutlinedIcon from '@mui/icons-material/MapsHomeWorkOutlined';
import { useDesignSystem } from "@/context/DesignSystemContext"

/**
 * @param {{data?: {title?: string, company?: string, image?: string, description?: string, technologies?: string[], startDate?: Date, endDate?: Date, workType?: "Remoto" | "Híbrido" | "Presencial" | "Freelancer"}}} props
 */
function ExperienceCard({ data = {} }) {
  const { title, company, image, description, technologies = [], workType } = data
  const { tokens } = useDesignSystem()

  const isCurrent = Boolean(data.startDate) && !data.endDate
  const startDate = data.startDate
    ?.toLocaleDateString('es-ES', { month: 'short', year: 'numeric', timeZone: 'UTC' }).replace('de', '')
  const endDate = data.endDate
    ?.toLocaleDateString('es-ES', { month: 'short', year: 'numeric', timeZone: 'UTC' }).replace('de', '')

  return (
    <Paper
      elevation={0}
      sx={{
        paddingY: { xs: 2.5, md: 3 },
        paddingX: { xs: 2.5, md: 3.5 },
        borderRadius: tokens.layout.radius.lg,
        border: "1px solid",
        borderColor: tokens.border,
        bgcolor: tokens.surface,
        transition: "border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          borderColor: tokens.strongBorder,
          transform: "translateY(-1px)",
          boxShadow: tokens.shadows.cardHover
        }
      }}
    >
      <Stack spacing={2}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: tokens.layout.radius.control,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid",
                borderColor: tokens.border,
                color: tokens.secondaryInk,
                flexShrink: 0,
                bgcolor: tokens.hoverFill,
                overflow: "hidden"
              }}
            >
              {image ? (
                <Box
                  component="img"
                  src={image}
                  alt={company || title || "Empresa"}
                  loading="lazy"
                  decoding="async"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block"
                  }}
                />
              ) : (
                <MapsHomeWorkOutlinedIcon fontSize="small" />
              )}
            </Box>
            <Stack spacing={0.25}>
              <Typography
                sx={{
                  fontFamily: tokens.typography.family.display,
                  fontSize: "1.15rem",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  color: tokens.primaryInk
                }}
              >
                {title || "Título del puesto"}
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.92rem",
                  color: tokens.secondaryInk,
                  fontWeight: 500
                }}
              >
                {company || "Empresa"}
              </Typography>
            </Stack>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            flexWrap="wrap"
            useFlexGap
          >
            {workType && (
              <Box
                sx={{
                  paddingInline: 1.25,
                  paddingBlock: 0.5,
                  borderRadius: tokens.layout.radius.sm,
                  border: "1px solid",
                  borderColor: tokens.border,
                  bgcolor: tokens.washFill,
                  fontFamily: tokens.typography.family.mono,
                  fontSize: "0.7rem",
                  color: tokens.secondaryInk,
                  letterSpacing: "0.05em",
                  whiteSpace: "nowrap"
                }}
              >
                {workType}
              </Box>
            )}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.75,
                paddingInline: 1.25,
                paddingBlock: 0.5,
                borderRadius: tokens.layout.radius.sm,
                border: "1px solid",
                borderColor: tokens.border,
                bgcolor: "transparent",
                fontFamily: tokens.typography.family.mono,
                fontSize: "0.7rem",
                color: tokens.mutedInk,
                letterSpacing: "0.05em",
                whiteSpace: "nowrap"
              }}
            >
              {isCurrent && (
                <Box
                  aria-hidden
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: tokens.layout.radius.circular,
                    bgcolor: tokens.badges.availableDot,
                    animation: "pulseDot 2s ease-in-out infinite",
                    flexShrink: 0
                  }}
                />
              )}
              {`${startDate || 'Fecha'}`} - {`${endDate || (isCurrent ? 'Actualidad' : 'Fecha')}`}
            </Box>
          </Stack>
        </Stack>

        {description && (
          <Typography
            sx={{
              color: tokens.secondaryInk,
              fontSize: "0.95rem",
              lineHeight: 1.7
            }}
          >
            {description}
          </Typography>
        )}

        {technologies.length > 0 && (
          <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
            {technologies.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                variant="outlined"
                sx={{
                  borderRadius: tokens.layout.radius.sm,
                  borderColor: tokens.border,
                  color: tokens.mutedInk,
                  bgcolor: tokens.washFill,
                  fontSize: tokens.typography.size.micro,
                  height: 24,
                  transition: `all ${tokens.layout.motion.fast}`,
                  "&:hover": {
                    borderColor: tokens.strongBorder,
                    bgcolor: tokens.hoverFill,
                    color: tokens.primaryInk
                  }
                }}
              />
            ))}
          </Stack>
        )}
      </Stack>
    </Paper>
  )
}

export default ExperienceCard
