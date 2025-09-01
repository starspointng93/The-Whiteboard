import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "../app/store";
import { createUser } from "../features/user/action";

export default function Workspace() {
  //const [user, setUser] = useState<string>("");
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => {
    return state?.user?.currentUser?.name;
  });
  useEffect(() => {
    dispatch(createUser({ name: "lucky" }));
  }, []);

  return <></>;
}
