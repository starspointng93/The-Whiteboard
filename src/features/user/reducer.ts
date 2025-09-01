import { createReducer } from "@reduxjs/toolkit";
import { createUser } from "./action";

export interface IUser {
  name: string;
}

export interface IUserReducer {
  currentUser?: IUser;
  projects?: string[];
}

const initialState: IUserReducer = {
  currentUser: { name: "sofie" },
  projects: [],
};

export const userReducer = createReducer(initialState, (builder) => {
  builder.addCase(createUser, (state, action) => {
    state.currentUser = action.payload;
  });
});
