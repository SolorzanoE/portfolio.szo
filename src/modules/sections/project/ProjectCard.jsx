import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import IconButton from "@mui/material/IconButton"
import Paper from "@mui/material/Paper"
import Stack from "@mui/material/Stack"
import Tooltip from "@mui/material/Tooltip"
import Typography from "@mui/material/Typography"
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward"
import GitHubIcon from "@mui/icons-material/GitHub"
import { useDesignSystem } from "@/context/DesignSystemContext"

/**
 * @param {{data?: {title?: string, description?: string, image?: string, imageFit?: "contain"|"cover", technologies?: string[], demoUrl?: string, repoUrl?: string}}} props
 */
const ProjectCard = ({ data = {} }) => {
  const {
    title,
    description,
    image,
    imageFit = "contain",
    technologies = [],
    demoUrl,
    repoUrl
  } = data

  const { tokens } = useDesignSystem()
  const primaryUrl = demoUrl || repoUrl
  const isContainedImage = imageFit === "contain"

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: tokens.layout.radius.lg,
        border: "1px solid",
        borderColor: tokens.border,
        bgcolor: tokens.surface,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          borderColor: tokens.strongBorder,
          transform: "translateY(-2px)",
          boxShadow: tokens.shadows.projectHover
        },
        "&:hover .project-cover": {
          transform: "scale(1.02)"
        }
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 10",
          overflow: "hidden",
          bgcolor: tokens.surfaceSubtle,
          borderBottom: "1px solid",
          borderColor: tokens.border,
          ...(isContainedImage && {
            "&::before": {
              content: '""',
              position: "absolute",
              inset: -24,
              backgroundImage: `url(${image})`,
              backgroundPosition: "center",
              backgroundSize: "cover",
              filter: "blur(18px)",
              opacity: 0.42,
              transform: "scale(1.08)",
              zIndex: 0
            },
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              backgroundColor: tokens.surfaceSubtle,
              opacity: 0.18,
              zIndex: 0
            }
          })
        }}
      >
        {image ? (
          <Box
            component="img"
            className="project-cover"
            src={image}
            alt={title || "Proyecto"}
            loading="lazy"
            decoding="async"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: imageFit,
              position: isContainedImage ? "relative" : "static",
              zIndex: isContainedImage ? 1 : "auto",
              transition: "transform 0.5s ease"
            }}
          />
        ) : (
          <Box
            className="project-cover"
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: tokens.secondaryInk,
              fontFamily: tokens.typography.family.editorial,
              fontStyle: "italic",
              fontSize: "1.4rem",
              transition: "transform 0.5s ease"
            }}
          >
            Vista previa
          </Box>
        )}
      </Box>

      <Stack spacing={1.75} sx={{ padding: { xs: 2.5, md: 3 }, flex: 1 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1.5}>
          <Typography
            component={primaryUrl ? "a" : "h3"}
            href={primaryUrl || undefined}
            target={primaryUrl ? "_blank" : undefined}
            rel={primaryUrl ? "noreferrer" : undefined}
            sx={{
              fontFamily: tokens.typography.family.display,
              fontSize: "1.2rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              lineHeight: 1.3,
              color: tokens.primaryInk,
              textDecoration: "none",
              cursor: primaryUrl ? "pointer" : "default",
              transition: "opacity 0.2s ease, color 0.2s ease",
              "&:hover": primaryUrl ? {
                color: tokens.primaryInk,
                opacity: 0.8
              } : {}
            }}
          >
            {title || "Título del proyecto"}
          </Typography>

          {(repoUrl || demoUrl) && (
            <Stack direction="row" spacing={0.25} alignItems="center" sx={{ flexShrink: 0 }}>
              {repoUrl && (
                <Tooltip title="Ver código" arrow>
                  <IconButton
                    size="small"
                    href={repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Ver código"
                    sx={{
                      width: 30,
                      height: 30,
                      color: tokens.mutedInk,
                      borderRadius: tokens.layout.radius.sm,
                      transition: `all ${tokens.layout.motion.fast}`,
                      "&:hover": {
                        color: tokens.primaryInk,
                        bgcolor: tokens.hoverFill
                      }
                    }}
                  >
                    <GitHubIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Tooltip>
              )}
              {demoUrl && (
                <Tooltip title="Demo en vivo" arrow>
                  <IconButton
                    size="small"
                    href={demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Demo en vivo"
                    sx={{
                      width: 30,
                      height: 30,
                      color: tokens.mutedInk,
                      borderRadius: tokens.layout.radius.sm,
                      transition: `all ${tokens.layout.motion.fast}`,
                      "& svg": {
                        transition: `transform ${tokens.layout.motion.fast}`
                      },
                      "&:hover": {
                        color: tokens.primaryInk,
                        bgcolor: tokens.hoverFill
                      },
                      "&:hover svg": {
                        transform: "translate(1.5px, -1.5px)"
                      }
                    }}
                  >
                    <ArrowOutwardIcon sx={{ fontSize: 17 }} />
                  </IconButton>
                </Tooltip>
              )}
            </Stack>
          )}
        </Stack>

        <Typography
          sx={{
            color: tokens.secondaryInk,
            fontSize: "0.92rem",
            flex: 1,
            lineHeight: 1.65
          }}
        >
          {description || "Breve descripción del proyecto, el problema que resuelve y tu rol en él."}
        </Typography>

        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap sx={{ paddingTop: 1 }}>
          {technologies.length > 0 ? (
            technologies.map((tech) => (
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
                  height: 22,
                  transition: `all ${tokens.layout.motion.fast}`,
                  "&:hover": {
                    borderColor: tokens.strongBorder,
                    bgcolor: tokens.hoverFill,
                    color: tokens.primaryInk
                  }
                }}
              />
            ))
          ) : (
            <Typography
              sx={{
                fontFamily: tokens.typography.family.mono,
                fontSize: tokens.typography.size.micro,
                color: tokens.mutedInk,
                letterSpacing: "0.06em",
                textTransform: "none"
              }}
            >
              Tecnologías
            </Typography>
          )}
        </Stack>
      </Stack>
    </Paper>
  )
}

export default ProjectCard
