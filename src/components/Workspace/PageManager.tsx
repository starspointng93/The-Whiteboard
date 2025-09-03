// ============================================================================
// PAGE MANAGER COMPONENT
// ============================================================================

import { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Typography,
  Tooltip,
  Divider,
  Button,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  ViewModule as ViewModuleIcon,
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  FileCopy as DuplicateIcon,
  DragIndicator as DragIcon,
} from "@mui/icons-material";
import { useCurrentProject, usePageNavigation } from "../../hooks";
import { responsive } from "../../theme";
import type { IPage } from "../../types";

const DRAWER_WIDTH = 280;

interface PageManagerProps {
  open: boolean;
  onClose: () => void;
}

const PageManager: React.FC<PageManagerProps> = ({ open, onClose }) => {
  const { currentProject, sortedPages, pageCount, hasProject } =
    useCurrentProject();
  const {
    currentPage,
    goToPage,
    createNewPage,
    deletePage,
    updatePageTitle,
    duplicatePage,
    reorderPageList,
    canDeletePage,
  } = usePageNavigation();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [draggedPageId, setDraggedPageId] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handlePageSelect = (pageId: string) => {
    goToPage(pageId);
  };

  const handleAddPage = () => {
    createNewPage();
  };

  const handlePageMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    pageId: string
  ) => {
    event.stopPropagation();
    setSelectedPageId(pageId);
    setAnchorEl(event.currentTarget);
  };

  const handlePageMenuClose = () => {
    setAnchorEl(null);
    setSelectedPageId(null);
  };

  const handleEditPageTitle = (event: React.MouseEvent) => {
    event.stopPropagation();
    handlePageMenuClose();
    const selectedPage = sortedPages.find((p) => p.id === selectedPageId);
    if (selectedPage) {
      const newTitle = prompt("Enter new page title:", selectedPage.title);
      if (newTitle && newTitle.trim() !== selectedPage.title) {
        updatePageTitle(selectedPage.id, newTitle.trim());
      }
    }
  };

  const handleDuplicatePage = (event: React.MouseEvent) => {
    event.stopPropagation();
    handlePageMenuClose();
    if (selectedPageId) {
      duplicatePage(selectedPageId);
    }
  };

  const handleDeletePage = (event: React.MouseEvent) => {
    event.stopPropagation();
    handlePageMenuClose();
    if (selectedPageId && canDeletePage) {
      const selectedPage = sortedPages.find((p) => p.id === selectedPageId);
      if (selectedPage && window.confirm(`Delete "${selectedPage.title}"?`)) {
        deletePage(selectedPageId);
      }
    }
  };

  const formatPageInfo = (page: IPage) => {
    const elementCount = page.elements?.length || 0;
    return `${elementCount} element${elementCount !== 1 ? "s" : ""}`;
  };

  // Drag and Drop handlers
  const handleDragStart = (event: React.DragEvent, pageId: string) => {
    setDraggedPageId(pageId);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", pageId);
  };

  const handleDragOver = (event: React.DragEvent, index: number) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (event: React.DragEvent, dropIndex: number) => {
    event.preventDefault();
    const draggedId = event.dataTransfer.getData("text/plain");

    if (draggedId && draggedId !== draggedPageId) return;

    const draggedIndex = sortedPages.findIndex((p) => p.id === draggedPageId);
    if (draggedIndex === -1 || draggedIndex === dropIndex) {
      setDraggedPageId(null);
      setDragOverIndex(null);
      return;
    }

    // Create new order array
    const newPages = [...sortedPages];
    const [draggedPage] = newPages.splice(draggedIndex, 1);
    newPages.splice(dropIndex, 0, draggedPage);

    // Update page orders and reorder
    const pageIds = newPages.map((page) => page.id);
    reorderPageList(pageIds);

    setDraggedPageId(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedPageId(null);
    setDragOverIndex(null);
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      variant="temporary"
      sx={{
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
        },
      }}
    >
      <Box sx={{ p: responsive.spacing }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2,
          }}
        >
          <ViewModuleIcon color="primary" />
          <Typography variant="h6" fontWeight={600}>
            Pages
          </Typography>
          {hasProject && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ ml: "auto" }}
            >
              {pageCount} page{pageCount !== 1 ? "s" : ""}
            </Typography>
          )}
        </Box>

        {/* Project Info */}
        {currentProject && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              {currentProject.title}
            </Typography>
            {currentProject.description && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: "0.8rem" }}
              >
                {currentProject.description}
              </Typography>
            )}
          </Box>
        )}

        <Divider sx={{ mb: 2 }} />

        {/* Add Page Button */}
        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={handleAddPage}
          fullWidth
          sx={{ mb: 2 }}
          disabled={!hasProject}
        >
          Add New Page
        </Button>

        {/* Pages List */}
        {hasProject && sortedPages.length > 0 ? (
          <List sx={{ p: 0 }}>
            {sortedPages.map((page, index) => (
              <ListItem
                key={page.id}
                disablePadding
                draggable
                onDragStart={(event) => handleDragStart(event, page.id)}
                onDragOver={(event) => handleDragOver(event, index)}
                onDragLeave={handleDragLeave}
                onDrop={(event) => handleDrop(event, index)}
                onDragEnd={handleDragEnd}
                sx={{
                  mb: 0.5,
                  borderRadius: 1,
                  bgcolor:
                    currentPage?.id === page.id
                      ? "primary.50"
                      : draggedPageId === page.id
                      ? "action.selected"
                      : "transparent",
                  border: "2px solid",
                  borderColor:
                    currentPage?.id === page.id
                      ? "primary.main"
                      : dragOverIndex === index
                      ? "primary.light"
                      : "divider",
                  opacity: draggedPageId === page.id ? 0.5 : 1,
                  transform:
                    dragOverIndex === index ? "scale(1.02)" : "scale(1)",
                  transition: "all 0.2s ease-in-out",
                  cursor: "grab",
                  "&:active": {
                    cursor: "grabbing",
                  },
                }}
              >
                <ListItemButton
                  onClick={() => handlePageSelect(page.id)}
                  sx={{
                    py: 1,
                    px: 1.5,
                    borderRadius: 1,
                  }}
                >
                  {/* Drag Handle */}
                  <DragIcon
                    sx={{
                      mr: 1,
                      color: "text.disabled",
                      fontSize: "1rem",
                      cursor: "grab",
                    }}
                  />

                  {/* Page Content */}
                  <ListItemText
                    primary={
                      <Typography
                        variant="body2"
                        fontWeight={currentPage?.id === page.id ? 600 : 400}
                        sx={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {page.title}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="caption" color="text.secondary">
                        {formatPageInfo(page)}
                      </Typography>
                    }
                  />

                  {/* Page Actions */}
                  <ListItemSecondaryAction>
                    <Tooltip title="Page Options">
                      <IconButton
                        size="small"
                        onClick={(event) => handlePageMenuOpen(event, page.id)}
                        sx={{ mr: -1 }}
                      >
                        <MoreVertIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </ListItemSecondaryAction>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        ) : (
          <Box
            sx={{
              textAlign: "center",
              py: 4,
              color: "text.secondary",
            }}
          >
            <Typography variant="body2">
              {hasProject ? "No pages in this project" : "No project selected"}
            </Typography>
          </Box>
        )}
      </Box>

      {/* Page Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handlePageMenuClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <MenuItem onClick={handleEditPageTitle}>
          <EditIcon sx={{ mr: 1, fontSize: "1rem" }} />
          Rename Page
        </MenuItem>
        <MenuItem onClick={handleDuplicatePage}>
          <DuplicateIcon sx={{ mr: 1, fontSize: "1rem" }} />
          Duplicate Page
        </MenuItem>
        {canDeletePage && (
          <MenuItem onClick={handleDeletePage} sx={{ color: "error.main" }}>
            <DeleteIcon sx={{ mr: 1, fontSize: "1rem" }} />
            Delete Page
          </MenuItem>
        )}
      </Menu>
    </Drawer>
  );
};

export default PageManager;
