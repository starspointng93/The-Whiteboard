import AppLayout from "../components/layout/AppLayout";
import WorkspaceEditor from "../components/Workspace/WorkspaceEditor";
import { useCurrentProject } from "../hooks";

export default function Workspace() {
  const { currentProject } = useCurrentProject();

  return (
    <AppLayout
      title={
        currentProject
          ? `Whiteboard - ${currentProject.title}`
          : "Whiteboard - Workspace"
      }
    >
      <WorkspaceEditor />
    </AppLayout>
  );
}
