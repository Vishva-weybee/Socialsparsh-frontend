import { GET_ROLES_AND_PERMISSIONS_FAILURE, GET_ROLES_AND_PERMISSIONS_REQUEST, GET_ROLES_AND_PERMISSIONS_SUCCESS } from "../actionTypes";
import { getRolesAndPermissionDetailService } from "./rolesAndPermissionDetailService";


const rolesandPermissionsDetailRequest = (type: string) => {
    return {
      type: type,
    };
  };
  const rolesandPermissionsDetailSuccess = (type: string, data: object) => {
    return {
      type: type,
      payload: data,
    };
  };
  const rolesandPermissionsDetailFailure = (type: string, error: string) => {
    return {
      type: type,
      payload: error,
    };
  };

export const getRolesAndPermission = () => {
    return async (dispatch: any) => {
      dispatch(rolesandPermissionsDetailRequest(GET_ROLES_AND_PERMISSIONS_REQUEST));
  
      await getRolesAndPermissionDetailService().then(
        (result: any) =>
          dispatch(rolesandPermissionsDetailSuccess(GET_ROLES_AND_PERMISSIONS_SUCCESS, result.data)),
        (error: any) =>
          dispatch(rolesandPermissionsDetailFailure(GET_ROLES_AND_PERMISSIONS_FAILURE, error.message))
      );
    };
  };