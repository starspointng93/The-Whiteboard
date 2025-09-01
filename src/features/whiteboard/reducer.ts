import { createReducer } from "@reduxjs/toolkit";
import { chooseBrush } from "./action";

export interface IWhiteboardState {
  tool: "brush" | "eraser";
  color: string;
  size: number;
}

const initialState = {
  tool: "brush",
  color: "#000000",
  size: 5,
};

const WhiteBoardSlice = createReducer(initialState, (builder) => {
  builder.addCase(
    chooseBrush,
    (state, { payload }: ReturnType<typeof chooseBrush>) => {
      const { tool } = payload;
      return { ...state, tool };
    }
  );
});

export default WhiteBoardSlice;
