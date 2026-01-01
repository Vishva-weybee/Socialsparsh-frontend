import { loginService } from "./loginService";
import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAILURE } from "../actionTypes";
import { GET_FRAMES_BY_USER_ID_SUCCESS } from "../../adminReducers/actionTypes";
import { framesByUserIdSuccess } from "../../adminReducers/frameByUserId/framesByUserIdAction";

const Request = (type: string) => {
  return {
    type: type,
  };
};
const Success = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const Failure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const loginDetails = () => {
  return (dispatch: any) => {
    dispatch(Request(LOGIN_REQUEST));
    return loginService().then(
      (result: any) => {
        dispatch(Success(LOGIN_SUCCESS, result));
        localStorage.setItem(
          "role",
          result?.data?.roleAndPermissions?.roleName
        );
        localStorage.setItem("userName", result?.data?.userName);
        dispatch(framesByUserIdSuccess(GET_FRAMES_BY_USER_ID_SUCCESS, []));
      },
      (error: any) => dispatch(Failure(LOGIN_FAILURE, error))
    );
  };
};
