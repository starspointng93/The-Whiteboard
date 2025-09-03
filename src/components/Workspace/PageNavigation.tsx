// ============================================================================
// PAGE NAVIGATION COMPONENT
// ============================================================================

import { useState } from "react";
import {
  Box,
  Tabs,
  Tab,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Chip,
  Tooltip,
} from "@mui/material";
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  FileCopy as DuplicateIcon,
} from "@mui/icons-material";
import { useCurrentProject, usePageNavigation } from "../../hooks";
import { responsive } from "../../theme";
import type { IPage } from "../../types";

interface PageNavigationProps {
  onAddPage?: () => void;
}

const PageNavigation: React.FC<PageNavigationProps> = ({ onAddPage }) => {
  const { currentProject, sortedPages, pageCount, hasProject } =
    useCurrentProject();
  const {
    currentPage,
    currentPageIndex,
    goToPageByIndex,
    createNewPage,
    deletePage,
    updatePageTitle,
    duplicatePage,
    canDeletePage,
  } = usePageNavigation();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);

  const handleTabChange = (event: React.SyntheticEvent, newIndex: number) => {
    goToPageByIndex(newIndex);
  };

  const handleAddPage = () => {
    createNewPage();
    onAddPage?.();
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
    // TODO: Implement page title editing modal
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

  if (!hasProject || !currentProject) {
    return (
      <Box
        sx={{
          p: responsive.spacing,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 64,
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          No project selected
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
        px: responsive.spacing,
        py: 1,
      }}
    >
      {/* Page Tabs and Controls */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          minHeight: 48,
        }}
      >
        {/* Page Tabs */}
        <Box sx={{ flex: 1, overflow: "hidden" }}>
          <Tabs
            value={currentPageIndex}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              minHeight: 40,
              "& .MuiTab-root": {
                minHeight: 40,
                minWidth: 120,
                maxWidth: 200,
                fontSize: "0.875rem",
                textTransform: "none",
                position: "relative",
              },
            }}
          >
            {sortedPages.map((page, index) => (
              <Tab
                key={page.id}
                label={
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      width: "100%",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        flex: 1,
                      }}
                    >
                      {page.title}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={(event) => handlePageMenuOpen(event, page.id)}
                      sx={{
                        ml: 0.5,
                        p: 0.25,
                        opacity: 0.7,
                        "&:hover": { opacity: 1 },
                      }}
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </Box>
                }
                value={index}
              />
            ))}
          </Tabs>
        </Box>

        {/* Add Page Button */}
        <Tooltip title="Add New Page">
          <IconButton
            onClick={handleAddPage}
            size="small"
            sx={{
              bgcolor: "primary.main",
              color: "primary.contrastText",
              "&:hover": { bgcolor: "primary.dark" },
            }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        {/* Page Count */}
        <Chip
          label={`${pageCount} page${pageCount !== 1 ? "s" : ""}`}
          size="small"
          variant="outlined"
          sx={{ ml: 1 }}
        />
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
    </Box>
  );
};

export default PageNavigation;
