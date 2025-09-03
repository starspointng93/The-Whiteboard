// ============================================================================
// RESET PASSWORD FORM COMPONENT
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
} from "@mui/material";
import { useAuth } from "../../hooks/useAuth";
import { responsive } from "../../theme";

interface ResetPasswordFormProps {
  onSwitchToLogin?: () => void;
}

const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  onSwitchToLogin,
}) => {
  const { resetUserPassword, isLoading, error, clearAuthError } = useAuth();
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);

    // Clear errors when user starts typing
    if (error) {
      clearAuthError();
    }
    if (successMessage) {
      setSuccessMessage("");
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!email.trim() || !email.includes("@")) {
      return;
    }

    const success = await resetUserPassword(email.trim());

    if (success) {
      setIsSubmitted(true);
      setSuccessMessage(
        "Password reset instructions have been sent to your email."
      );
    }
  };

  const handleBackToLogin = () => {
    setIsSubmitted(false);
    setSuccessMessage("");
    setEmail("");
    clearAuthError();
    onSwitchToLogin?.();
  };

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
            Reset Password
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            align="center"
            sx={{ mb: responsive.spacing }}
          >
            {isSubmitted
              ? "Check your email for reset instructions"
              : "Enter your email address and we'll send you a link to reset your password"}
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {successMessage && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {successMessage}
            </Alert>
          )}

          {!isSubmitted ? (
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
                value={email}
                onChange={handleInputChange}
                disabled={isLoading}
                error={email.trim() !== "" && !email.includes("@")}
                helperText={
                  email.trim() !== "" && !email.includes("@")
                    ? "Please enter a valid email address"
                    : ""
                }
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
                disabled={isLoading || !email.trim() || !email.includes("@")}
              >
                {isLoading ? <CircularProgress size={24} /> : "Send Reset Link"}
              </Button>
            </Box>
          ) : (
            <Box sx={{ mt: 3, mb: 2 }}>
              <Alert severity="info" sx={{ mb: 2 }}>
                For demo purposes, all demo accounts use the password "demo123".
                You can return to login and use any of the demo accounts.
              </Alert>
              <Button fullWidth variant="contained" onClick={handleBackToLogin}>
                Back to Login
              </Button>
            </Box>
          )}

          {!isSubmitted && (
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="body2">
                Remember your password?{" "}
                <Link
                  component="button"
                  variant="body2"
                  onClick={handleBackToLogin}
                  disabled={isLoading}
                >
                  Back to login
                </Link>
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default ResetPasswordForm;
