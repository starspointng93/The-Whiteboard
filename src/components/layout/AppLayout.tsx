// ============================================================================
// APP LAYOUT COMPONENT
// ============================================================================

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Divider,
  Tab,
  Tabs,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Edit as WorkspaceIcon,
} from "@mui/icons-material";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
}

const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  title = "Whiteboard",
}) => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  // Determine current tab based on route
  const getCurrentTab = () => {
    if (location.pathname.startsWith("/projects")) return 0;
    if (location.pathname.startsWith("/workspace")) return 1;
    return 0;
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleMenuClose();
    await logout();
    navigate("/auth/login");
  };

  const handleProfile = () => {
    handleMenuClose();
    // TODO: Navigate to profile page when implemented
    console.log("Profile clicked");
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    switch (newValue) {
      case 0:
        navigate("/projects");
        break;
      case 1:
        navigate("/workspace");
        break;
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <AppBar position="static" elevation={1}>
        <Toolbar sx={{ minHeight: { xs: 56, sm: 64 } }}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontSize: { xs: "1.1rem", sm: "1.25rem" },
              fontWeight: 600,
              mr: { xs: 2, sm: 4 },
            }}
          >
            {title}
          </Typography>

          {/* Navigation Tabs */}
          <Tabs
            value={getCurrentTab()}
            onChange={handleTabChange}
            sx={{
              flexGrow: 1,
              "& .MuiTab-root": {
                color: "inherit",
                opacity: 0.7,
                "&.Mui-selected": {
                  opacity: 1,
                },
              },
              "& .MuiTabs-indicator": {
                backgroundColor: "secondary.main",
              },
            }}
          >
            <Tab
              icon={<DashboardIcon />}
              label="Projects"
              iconPosition="start"
              sx={{ display: { xs: "none", sm: "flex" } }}
            />
            <Tab
              icon={<WorkspaceIcon />}
              label="Workspace"
              iconPosition="start"
              sx={{ display: { xs: "none", sm: "flex" } }}
            />
          </Tabs>

          {/* Mobile Navigation */}
          <Box sx={{ display: { xs: "flex", sm: "none" }, mr: 2 }}>
            <Tabs
              value={getCurrentTab()}
              onChange={handleTabChange}
              sx={{
                "& .MuiTab-root": {
                  color: "inherit",
                  opacity: 0.7,
                  minWidth: 48,
                  "&.Mui-selected": {
                    opacity: 1,
                  },
                },
                "& .MuiTabs-indicator": {
                  backgroundColor: "secondary.main",
                },
              }}
            >
              <Tab icon={<DashboardIcon />} />
              <Tab icon={<WorkspaceIcon />} />
            </Tabs>
          </Box>

          {currentUser && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 0.5, sm: 1 },
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  mr: { xs: 0.5, sm: 1 },
                  display: { xs: "none", sm: "block" },
                  fontSize: { sm: "0.875rem", md: "1rem" },
                }}
              >
                Welcome, {currentUser.name}
              </Typography>
              <IconButton
                size="small"
                onClick={handleMenuOpen}
                sx={{ ml: { xs: 0.5, sm: 1 } }}
              >
                <Avatar
                  sx={{
                    width: { xs: 28, sm: 32, md: 36 },
                    height: { xs: 28, sm: 32, md: 36 },
                    bgcolor: "secondary.main",
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}
                >
                  {currentUser.name.charAt(0).toUpperCase()}
                </Avatar>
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
                <MenuItem onClick={handleProfile}>
                  <Typography variant="body2">Profile</Typography>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>
                  <Typography variant="body2" color="error">
                    Logout
                  </Typography>
                </MenuItem>
              </Menu>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, overflow: "hidden" }}>{children}</Box>
    </Box>
  );
};

export default AppLayout;
