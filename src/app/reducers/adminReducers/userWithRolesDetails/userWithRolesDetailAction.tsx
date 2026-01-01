import {
  customizeShowToastMessageSuccess,
  searchparam,
  showToastMessageFailure,
  showToastMessageSuccess,
} from "../../../helpers/helperFunction";
import { adminRelativePath } from "../../../helpers/relativePath";
import { USER_AND_ROLES } from "../../../helpers/RoutesConstant";
import { addTagService } from "../../socialReducers/tag/tagService";
import {
  ADD_ROLE_FAILURE,
  ADD_ROLE_REQUEST,
  ADD_ROLE_SUCCESS,
  DELETE_USER_FAILURE,
  DELETE_USER_REQUEST,
  DELETE_USER_SUCCESS,
  GET_PERMISSION_FAILURE,
  GET_PERMISSION_REQUEST,
  GET_PERMISSION_SUCCESS,
  GET_ROLE_BY_ID_FAILURE,
  GET_ROLE_BY_ID_REQUEST,
  GET_ROLE_BY_ID_SUCCESS,
  GET_USER_WITH_ROLES_FAILURE,
  GET_USER_WITH_ROLES_REQUEST,
  GET_USER_WITH_ROLES_SUCCESS,
  UPDATE_ROLE_FAILURE,
  UPDATE_ROLE_REQUEST,
  UPDATE_ROLE_SUCCESS,
} from "../actionTypes";
import {
  addRoleService,
  deleteUserService,
  getRoleByIdService,
  getUserWithRoleDetailService,
  updateRoleService,
} from "./userWithRolesDetailService";

const userWithRolesDetailRequest = (type: string) => {
  return {
    type: type,
  };
};
const userWithRolesDetailSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const userWithRolesDetailFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const getUserWithRoles = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(userWithRolesDetailRequest(GET_USER_WITH_ROLES_REQUEST));
    await getUserWithRoleDetailService(searchObj).then(
      (result: any) =>
        dispatch(
          userWithRolesDetailSuccess(GET_USER_WITH_ROLES_SUCCESS, result.data)
        ),
      (error: any) =>
        dispatch(
          userWithRolesDetailFailure(GET_USER_WITH_ROLES_FAILURE, error.message)
        )
    );
  };
};

export const deleteUser = (
  id: number,
  isActive: boolean,
  callback?: Function
) => {
  return async (dispatch: any) => {
    dispatch(userWithRolesDetailRequest(DELETE_USER_REQUEST));
    await deleteUserService(id, isActive).then(
      (result: any) => {
        dispatch(userWithRolesDetailSuccess(DELETE_USER_SUCCESS, result));
        customizeShowToastMessageSuccess("User Status Updated Successfully");
        callback && callback();
      },
      (error: any) => {
        dispatch(
          userWithRolesDetailFailure(DELETE_USER_FAILURE, error.message)
        );
      }
    );
  };
};

export const addRole = (formData: object) => {
  return async (dispatch: any) => {
    dispatch(userWithRolesDetailRequest(ADD_ROLE_REQUEST));

    await addRoleService(formData).then(
      (result: any) => {
        dispatch(userWithRolesDetailSuccess(ADD_ROLE_SUCCESS, result));
        showToastMessageSuccess();
        // callback(adminRelativePath(USER_AND_ROLES));
      },
      (error: any) => {
        dispatch(userWithRolesDetailFailure(ADD_ROLE_FAILURE, error.message));
        showToastMessageFailure();
      }
    );
  };
};

export const getRoleById = (id: any) => {
  return async (dispatch: any) => {
    dispatch(userWithRolesDetailRequest(GET_ROLE_BY_ID_REQUEST));
    await getRoleByIdService(id).then(
      (result: any) => {
        dispatch(userWithRolesDetailSuccess(GET_ROLE_BY_ID_SUCCESS, result));
      },
      (error: any) => {
        dispatch(
          userWithRolesDetailFailure(GET_ROLE_BY_ID_FAILURE, error.message)
        );
      }
    );
  };
};

export const updateRole = (fromData: object) => {
  return async (dispatch: any) => {
    dispatch(userWithRolesDetailRequest(UPDATE_ROLE_REQUEST));

    await updateRoleService(fromData).then(
      (result: any) => {
        dispatch(userWithRolesDetailSuccess(UPDATE_ROLE_SUCCESS, result));
        showToastMessageSuccess();
        // callback(adminRelativePath(USER_AND_ROLES));
      },
      (error: any) => {
        dispatch(
          userWithRolesDetailFailure(UPDATE_ROLE_FAILURE, error.message)
        );
        showToastMessageFailure();
      }
    );
  };
};
