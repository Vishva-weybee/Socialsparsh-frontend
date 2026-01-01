import {
  showToastMessageFailure,
  showToastMessageSuccess,
} from "@src/app/helpers/helperFunction";
import {
  DELETE_ACCOUNT_FAILURE,
  DELETE_ACCOUNT_REQUEST,
  DELETE_ACCOUNT_SUCCESS,
  VERIFY_PASSWORD_FAILURE,
  VERIFY_PASSWORD_REQUEST,
  VERIFY_PASSWORD_SUCCESS,
} from "./actionTypes";
import { deleteUser, verfiyPassword } from "./deleteUserService";

const fetchRequest = (type: string) => {
  return {
    type: type,
  };
};
const fetchSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const fetchFailure = (type: string, error: string) => {
  return {
    type: type,
    error: error,
  };
};

export interface verfiyPassProp {
  password: string;
}

export const verfiyPasswordAction = (
  password: verfiyPassProp,
  setShowModal: Function
) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(VERIFY_PASSWORD_REQUEST));
    verfiyPassword(password).then(
      (result: any) => {
        dispatch(fetchSuccess(VERIFY_PASSWORD_SUCCESS, result));
        setShowModal(true);
      },
      (error: any) => {
        dispatch(fetchFailure(VERIFY_PASSWORD_FAILURE, error));
        showToastMessageFailure(error.response.data.message);
      }
    );
  };
};

export const deleteUserAction = (callback: Function) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(DELETE_ACCOUNT_REQUEST));
    deleteUser().then(
      (result: any) => {
        dispatch(fetchSuccess(DELETE_ACCOUNT_SUCCESS, result));
        callback();
        showToastMessageSuccess("Your account has been deleted");
      },
      (error: any) => {
        dispatch(fetchFailure(DELETE_ACCOUNT_FAILURE, error));
        showToastMessageFailure(
          error.response?.data?.message ||
            error.response?.data?.error?.errorMessage
        );
      }
    );
  };
};
