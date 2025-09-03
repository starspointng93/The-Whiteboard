// ============================================================================
// AUTH PAGE COMPONENT
// ============================================================================

import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ResetPasswordForm from "./ResetPasswordForm";

type AuthMode = "login" | "register" | "reset";

interface AuthPageProps {
  initialMode?: AuthMode;
}

const AuthPage: React.FC<AuthPageProps> = ({ initialMode = "login" }) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);

  const switchToLogin = () => setMode("login");
  const switchToRegister = () => setMode("register");
  const switchToReset = () => setMode("reset");

  switch (mode) {
    case "register":
      return <RegisterForm onSwitchToLogin={switchToLogin} />;
    case "reset":
      return <ResetPasswordForm onSwitchToLogin={switchToLogin} />;
    default:
      return (
        <LoginForm
          onSwitchToRegister={switchToRegister}
          onSwitchToReset={switchToReset}
        />
      );
  }
};

export default AuthPage;

