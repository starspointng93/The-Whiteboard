// ============================================================================
// HISTORY REDUCER
// ============================================================================

import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { IHistoryState, ICanvasElement } from "../../types";
import { MAX_HISTORY_SIZE } from "../../constants";

const initialState: IHistoryState = {
  past: [],
  present: [],
  future: [],
  maxHistorySize: MAX_HISTORY_SIZE,
};

const historySlice = createSlice({
  name: "history",
  initialState,
  reducers: {
    // Add new state to history
    pushToHistory: (state, action: PayloadAction<ICanvasElement[]>) => {
      // Add current present to past
      state.past.push(state.present);

      // Limit history size
      if (state.past.length > state.maxHistorySize) {
        state.past = state.past.slice(-state.maxHistorySize);
      }

      // Set new present and clear future
      state.present = action.payload;
      state.future = [];
    },

    // Undo operation
    undo: (state) => {
      if (state.past.length > 0) {
        const previous = state.past.pop()!;
        state.future.unshift(state.present);
        state.present = previous;
      }
    },

    // Redo operation
    redo: (state) => {
      if (state.future.length > 0) {
        const next = state.future.shift()!;
        state.past.push(state.present);
        state.present = next;
      }
    },

    // Set current state without affecting history
    setPresent: (state, action: PayloadAction<ICanvasElement[]>) => {
      state.present = action.payload;
    },

    // Clear all history
    clearHistory: (state) => {
      state.past = [];
      state.future = [];
    },

    // Reset to initial state
    resetHistory: () => initialState,
  },
});

export const {
  pushToHistory,
  undo,
  redo,
  setPresent,
  clearHistory,
  resetHistory,
} = historySlice.actions;

export default historySlice.reducer;
