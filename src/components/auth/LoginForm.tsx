// ============================================================================
// LOGIN FORM COMPONENT
// ============================================================================

import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Link,
  Divider,
  Chip,
} from "@mui/material";
import { useAuth } from "../../hooks/useAuth";
import { MockAuthService } from "../../services/auth/mockAuthService";
import { responsive } from "../../theme";

interface LoginFormProps {
  onSwitchToRegister?: () => void;
  onSwitchToReset?: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({
  onSwitchToRegister,
  onSwitchToReset,
}) => {
  const { login, isLoading, error, clearAuthError } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));

      // Clear error when user starts typing
      if (error) {
        clearAuthError();
      }
    };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      return;
    }

    await login(formData);
  };

  const handleDemoLogin = (demoEmail: string) => {
    setFormData({
      email: demoEmail,
      password: "demo123",
    });
  };

  const demoCredentials = MockAuthService.getDemoCredentials();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        bgcolor: "background.default",
        p: responsive.spacing,
      }}
    >
      <Card
        sx={{
          maxWidth: responsive.authForm.maxWidth,
          width: "100%",
          mx: "auto",
        }}
      >
        <CardContent sx={{ p: responsive.authForm.padding }}>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            align="center"
            sx={{
              fontWeight: 600,
              color: "primary.main",
            }}
          >
            Welcome Back
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            align="center"
            sx={{ mb: responsive.spacing }}
          >
            Sign in to your whiteboard account
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={formData.email}
              onChange={handleInputChange("email")}
              disabled={isLoading}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleInputChange("password")}
              disabled={isLoading}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={
                isLoading || !formData.email.trim() || !formData.password.trim()
              }
            >
              {isLoading ? <CircularProgress size={24} /> : "Sign In"}
            </Button>
          </Box>

          <Box sx={{ textAlign: "center", mb: 2 }}>
            <Link
              component="button"
              variant="body2"
              onClick={onSwitchToReset}
              disabled={isLoading}
            >
              Forgot password?
            </Link>
          </Box>

          <Divider sx={{ my: 2 }}>
            <Chip label="Demo Accounts" size="small" />
          </Divider>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Try these demo accounts:
            </Typography>
            {demoCredentials.map((demo, index) => (
              <Button
                key={index}
                variant="outlined"
                size="small"
                fullWidth
                sx={{ mb: 1 }}
                onClick={() => handleDemoLogin(demo.email)}
                disabled={isLoading}
              >
                {demo.name} ({demo.email})
              </Button>
            ))}
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ textAlign: "center" }}>
            <Typography variant="body2">
              Don't have an account?{" "}
              <Link
                component="button"
                variant="body2"
                onClick={onSwitchToRegister}
                disabled={isLoading}
              >
                Sign up
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginForm;
