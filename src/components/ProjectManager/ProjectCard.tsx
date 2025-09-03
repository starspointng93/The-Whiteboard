// ============================================================================
// PROJECT CARD COMPONENT
// ============================================================================

import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Chip,
} from "@mui/material";
import {
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  FileCopy as DuplicateIcon,
  Delete as DeleteIcon,
  Launch as LaunchIcon,
} from "@mui/icons-material";
import { useState } from "react";
import type { IProject } from "../../types";
import { responsive } from "../../theme";

interface ProjectCardProps {
  project: IProject;
  onOpen: (project: IProject) => void;
  onEdit: (project: IProject) => void;
  onDuplicate: (project: IProject) => void;
  onDelete: (project: IProject) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpen,
  onEdit,
  onDuplicate,
  onDelete,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleOpen = (event: React.MouseEvent) => {
    event.stopPropagation();
    handleMenuClose();
    onOpen(project);
  };

  const handleEdit = (event: React.MouseEvent) => {
    event.stopPropagation();
    handleMenuClose();
    onEdit(project);
  };

  const handleDuplicate = (event: React.MouseEvent) => {
    event.stopPropagation();
    handleMenuClose();
    onDuplicate(project);
  };

  const handleDelete = (event: React.MouseEvent) => {
    event.stopPropagation();
    handleMenuClose();
    onDelete(project);
  };

  const handleCardClick = () => {
    onOpen(project);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <Card
      sx={{
        cursor: "pointer",
        transition: "all 0.2s ease-in-out",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        },
      }}
      onClick={handleCardClick}
    >
      {/* Project Thumbnail */}
      <Box
        sx={{
          height: 120,
          bgcolor: "grey.100",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} thumbnail`}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <Typography variant="body2" color="text.secondary">
            No Preview
          </Typography>
        )}

        {/* Pages Count Badge */}
        <Chip
          label={`${project.pages.length} page${
            project.pages.length !== 1 ? "s" : ""
          }`}
          size="small"
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            bgcolor: "background.paper",
            fontSize: "0.75rem",
          }}
        />
      </Box>

      <CardContent sx={{ p: responsive.spacing }}>
        <Typography
          variant="h6"
          component="h3"
          sx={{
            fontWeight: 600,
            mb: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {project.title}
        </Typography>

        {project.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              minHeight: "2.5em",
            }}
          >
            {project.description}
          </Typography>
        )}

        <Typography variant="caption" color="text.secondary">
          Updated {formatDate(project.updatedAt)}
        </Typography>
      </CardContent>

      <CardActions
        sx={{
          justifyContent: "space-between",
          px: responsive.spacing,
          pb: responsive.spacing,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Created {formatDate(project.createdAt)}
        </Typography>

        <IconButton size="small" onClick={handleMenuOpen} sx={{ ml: "auto" }}>
          <MoreVertIcon />
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <MenuItem onClick={handleOpen}>
            <LaunchIcon sx={{ mr: 1, fontSize: "1rem" }} />
            Open in Workspace
          </MenuItem>
          <MenuItem onClick={handleEdit}>
            <EditIcon sx={{ mr: 1, fontSize: "1rem" }} />
            Edit Details
          </MenuItem>
          <MenuItem onClick={handleDuplicate}>
            <DuplicateIcon sx={{ mr: 1, fontSize: "1rem" }} />
            Duplicate
          </MenuItem>
          <MenuItem onClick={handleDelete} sx={{ color: "error.main" }}>
            <DeleteIcon sx={{ mr: 1, fontSize: "1rem" }} />
            Delete
          </MenuItem>
        </Menu>
      </CardActions>
    </Card>
  );
};

export default ProjectCard;
