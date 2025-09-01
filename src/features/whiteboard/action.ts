import { createAppAction } from "../../app/action";

const actionKey = "whiteboard";

export const chooseBrush = createAppAction<{ tool: string }>(
  "BRUSH",
  actionKey
);
