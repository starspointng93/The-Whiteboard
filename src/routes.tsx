import { Routes, Route } from "react-router-dom";
import Workspace from "./pages/workspace";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Workspace />} />
    </Routes>
  );
}
