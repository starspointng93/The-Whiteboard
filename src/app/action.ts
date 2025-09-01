import { createAction } from "@reduxjs/toolkit";

export const createAppAction = <T>(name: string, key: string) => {
  return createAction<T>(`@@${key}/${name}`);
};
