import { userWithRoleDetailReducer } from "./userWithRolesDetails/userWithRolesDetailReducer";
import { rolesAndPermissionDetailReducer } from "./rolesAndPermissionDetails/rolesAndPermissionDetailReducer";
import { permissionDetailReducer } from "./permissionDetails/permissionDetailReducer";
import { rolesByIdReducer } from "./userWithRolesDetails/rolesByIdReducer";
import { framesByUserIDReducer } from "./frameByUserId/framesByUserIdReducer";
import { FrameWithUserDataReducer } from "./frameByUserId/frameWithUserDataReducer";
import { SetDefaultFrameReducer } from "./frameByUserId/setDefaultFrameReducer";
import { assignFrameToUserReducer } from "./frameByUserId/assignFrameToUserReducer";
import { userAppsReducer } from "./userWithRolesDetails/userAppsReducer";
import { framesWithPaginationReducer } from "./frameByUserId/framesWithPaginationReducer";

export default {
  userWithRoleDetailReducer,
  rolesAndPermissionDetailReducer,
  permissionDetailReducer,
  rolesByIdReducer,
  framesByUserIDReducer,
  FrameWithUserDataReducer,
  SetDefaultFrameReducer,
  assignFrameToUserReducer,
  userAppsReducer,
  framesWithPaginationReducer,
};
