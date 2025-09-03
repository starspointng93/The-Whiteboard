// ============================================================================
// PROJECTS PAGE
// ============================================================================

import AppLayout from "../components/layout/AppLayout";
import { ProjectDashboard } from "../components/ProjectManager";

export default function ProjectsPage() {
  return (
    <AppLayout title="Whiteboard - Projects">
      <ProjectDashboard />
    </AppLayout>
  );
}
