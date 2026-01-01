import { getUserApps } from "@src/app/services/admin/user";
import { number } from "yup";
import {
  GET_USER_APPS_FAILURE,
  GET_USER_APPS_REQUEST,
  GET_USER_APPS_SUCCESS,
} from "../actionTypes";

export const getAllUserApps = (userId: string | undefined) => {
  return async (dispatch: any) => {
    dispatch({ type: GET_USER_APPS_REQUEST });
    await getUserApps(userId).then(
      (result: any) => {
        dispatch({ type: GET_USER_APPS_SUCCESS, payload: result.data });
      },
      (error: any) => {
        dispatch({ type: GET_USER_APPS_FAILURE, payload: error });
      }
    );
  };
};
