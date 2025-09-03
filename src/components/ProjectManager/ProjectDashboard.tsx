// ============================================================================
// PROJECT DASHBOARD COMPONENT
// ============================================================================

import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Chip,
  Alert,
  CircularProgress,
  Fab,
} from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../app/store";
import type { IProject } from "../../types";
import { responsive } from "../../theme";
import { useAuth } from "../../hooks/useAuth";
import ProjectCard from "./ProjectCard";
import CreateProjectModal from "./CreateProjectModal";
import EditProjectModal from "./EditProjectModal";
import DeleteProjectDialog from "./DeleteProjectDialog";
import {
  createProject,
  duplicateProject,
  removeProject,
  setCurrentProject,
} from "../../features/projects/reducer";

type SortOption = "updated" | "created" | "title";

const ProjectDashboard: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const { projects, isLoading, error } = useSelector(
    (state: RootState) => state.projects
  );

  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<IProject | null>(null);

  // Sort projects
  const sortedProjects = useMemo(() => {
    const sorted = [...projects].sort((a, b) => {
      switch (sortBy) {
        case "title":
          return a.title.localeCompare(b.title);
        case "created":
          return b.createdAt - a.createdAt;
        case "updated":
        default:
          return b.updatedAt - a.updatedAt;
      }
    });

    return sorted;
  }, [projects, sortBy]);

  const handleCreateProject = (data: {
    title: string;
    description?: string;
  }) => {
    if (!currentUser) return;

    dispatch(
      createProject({
        title: data.title,
        description: data.description,
        ownerId: currentUser.id,
      })
    );

    setCreateModalOpen(false);
    // Navigate to the new project (it becomes current project automatically)
    navigate("/workspace");
  };

  const handleOpenProject = (project: IProject) => {
    dispatch(setCurrentProject(project));
    navigate("/workspace");
  };

  const handleEditProject = (project: IProject) => {
    setSelectedProject(project);
    setEditModalOpen(true);
  };

  const handleDuplicateProject = (project: IProject) => {
    dispatch(duplicateProject(project.id));
  };

  const handleDeleteProject = (project: IProject) => {
    debugger;
    setSelectedProject(project);
    setDeleteDialogOpen(true);
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
    setSelectedProject(null);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setSelectedProject(null);
  };

  const handleSortChange = (newSort: SortOption) => {
    setSortBy(newSort);
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "50vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: responsive.workspace.padding, maxWidth: "100%", mx: "auto" }}>
      {/* Controls */}
      <Paper
        elevation={1}
        sx={{
          p: responsive.spacing,
          mb: responsive.spacing,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: responsive.spacing,
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        {/* Sort Options */}
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Chip
            label="Recently Updated"
            variant={sortBy === "updated" ? "filled" : "outlined"}
            onClick={() => handleSortChange("updated")}
            size="small"
          />
          <Chip
            label="Recently Created"
            variant={sortBy === "created" ? "filled" : "outlined"}
            onClick={() => handleSortChange("created")}
            size="small"
          />
          <Chip
            label="Name"
            variant={sortBy === "title" ? "filled" : "outlined"}
            onClick={() => handleSortChange("title")}
            size="small"
          />
        </Box>

        {/* Create Button */}
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setCreateModalOpen(true)}
          sx={{ whiteSpace: "nowrap" }}
        >
          New Project
        </Button>
      </Paper>

      {/* Error Display */}
      {error && (
        <Alert severity="error" sx={{ mb: responsive.spacing }}>
          {error}
        </Alert>
      )}

      {/* Projects Grid */}
      {sortedProjects.length > 0 ? (
        <Grid container spacing={responsive.spacing}>
          {sortedProjects.map((project) => (
            <Grid {...responsive.grid.projectCard} key={project.id}>
              <ProjectCard
                project={project}
                onOpen={handleOpenProject}
                onEdit={handleEditProject}
                onDuplicate={handleDuplicateProject}
                onDelete={handleDeleteProject}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Paper
          elevation={0}
          sx={{
            p: responsive.authForm.padding,
            textAlign: "center",
            bgcolor: "grey.50",
          }}
        >
          <Typography variant="h6" gutterBottom>
            No projects yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Create your first whiteboard project to get started
          </Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => setCreateModalOpen(true)}
          >
            Create Your First Project
          </Button>
        </Paper>
      )}

      {/* Floating Action Button (Mobile) */}
      <Fab
        color="primary"
        aria-label="create project"
        onClick={() => setCreateModalOpen(true)}
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          display: { xs: "flex", sm: "none" },
        }}
      >
        <AddIcon />
      </Fab>

      {/* Modals */}
      <CreateProjectModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreate={handleCreateProject}
        isLoading={isLoading}
      />

      <EditProjectModal
        open={editModalOpen}
        project={selectedProject}
        onClose={handleCloseEditModal}
      />

      <DeleteProjectDialog
        open={deleteDialogOpen}
        project={selectedProject}
        onClose={handleCloseDeleteDialog}
      />
    </Box>
  );
};

export default ProjectDashboard;
