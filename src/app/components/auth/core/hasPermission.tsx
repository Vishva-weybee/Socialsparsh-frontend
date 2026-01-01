// import { getRole } from "./AuthHelpers";

// export const actionsRole = {
//   VIEW_FILE: "VIEW_FILE",
//   ONLY_ADMIN: "ONLY_ADMIN",
//   ADD_TEMPLATE:"ADD_TEMPLATE",
// };

// const mappings = new Map();

// mappings.set(actionsRole, ["User", "Admin"]);
// mappings.set(actionsRole.ONLY_ADMIN, ["Admin"]);

// function hasPermission(action: any) {
//   // const role = getRole();

//   if (!role) {
//     return false;
//   }

//   if (mappings.has(action) && role) {
//     return mappings.get(action).includes(role);
//   }

//   return false;
// }

// export default hasPermission;

import { useEffect } from "react";
import { connect } from "react-redux";
import { loginDetails } from "../../../reducers/authReducer/Login/loginAction";
import Loader from "../../commomComponent/common/Loader";

interface Props {
  permissions: any;
  requiredPermission: string;
  // children: React.ReactNode;
}

const hasPermission = ({ permissions, requiredPermission }: Props): any => {
  if (permissions) {
    const isAccepted = permissions?.includes(requiredPermission);
    return isAccepted;
  }

  return false;
};

export default hasPermission;
