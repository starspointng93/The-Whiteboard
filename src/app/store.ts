import { configureStore } from "@reduxjs/toolkit";

// Import all reducers
import authReducer from "../features/auth/reducer";
import projectsReducer from "../features/projects/reducer";
import canvasReducer from "../features/canvas/reducer";
import toolsReducer from "../features/tools/reducer";
import historyReducer from "../features/history/reducer";
import uiReducer from "../features/ui/reducer";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    projects: projectsReducer,
    canvas: canvasReducer,
    tools: toolsReducer,
    history: historyReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serialization checks
        ignoredActions: ["history/pushToHistory"],
        // Ignore these field paths in all actions
        ignoredActionsPaths: ["payload.execute", "payload.undo"],
      },
    }),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
