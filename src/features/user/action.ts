import { createAppAction } from "../../app/action";

const actionKey = "@user";

export const createUser = createAppAction<{ name: string }>(
  `CREATE_USER`,
  actionKey
);
