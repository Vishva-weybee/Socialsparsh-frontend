import { GET_PERMISSION_FAILURE, GET_PERMISSION_REQUEST, GET_PERMISSION_SUCCESS } from "../actionTypes";
import { getPermissionsService } from "./permissionDetailService";

const permissionsRequest = (type: string) => {
    return {
      type: type,
    };
  };
  const permissionsSuccess = (type: string, data: object) => {
    return {
      type: type,
      payload: data,
    };
  };
  const permissionsFailure = (type: string, error: string) => {
    return {
      type: type,
      payload: error,
    };
  };


export const getPermissions = () => {
    return async (dispatch: any) => {
      dispatch(permissionsRequest(GET_PERMISSION_REQUEST));
  
      await getPermissionsService().then(
        (result: any) =>
          dispatch(permissionsSuccess(GET_PERMISSION_SUCCESS, result.data)),
        (error: any) =>
          dispatch(permissionsFailure(GET_PERMISSION_FAILURE, error.message))
      );
    };
  };