import {
  DELETE_ACCOUNT_FAILURE,
  DELETE_ACCOUNT_REQUEST,
  DELETE_ACCOUNT_SUCCESS,
  VERIFY_PASSWORD_FAILURE,
  VERIFY_PASSWORD_REQUEST,
  VERIFY_PASSWORD_SUCCESS,
} from "./actionTypes";

export interface IDeleteUser {
  verifying: boolean;
  verifyUserError: string;
  verifyStatus: any;

  deleting: boolean;
  deleteUserError: string;
  deleteStatus: any;
}

const initialState: IDeleteUser = {
  verifying: false,
  verifyUserError: "",
  verifyStatus: {},

  deleting: false,
  deleteUserError: "",
  deleteStatus: {},
};

export interface action {
  type: string;
  payload: any;
}

const deleteUserReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case DELETE_ACCOUNT_REQUEST:
      return {
        ...state,
        deleting: true,
      };
    case DELETE_ACCOUNT_SUCCESS:
      return {
        ...state,
        deleting: false,
        deleteStatus: action.payload,
        getBillError: "",
      };
    case DELETE_ACCOUNT_FAILURE:
      return {
        ...state,
        deleting: false,
        deleteStatus: {},
        deleteUserError: action.payload,
      };
    case VERIFY_PASSWORD_REQUEST:
      return {
        ...state,
        verifying: true,
      };
    case VERIFY_PASSWORD_SUCCESS:
      return {
        ...state,
        verifying: false,
        deleteUserError: "",
        verifyStatus: action.payload,
      };
    case VERIFY_PASSWORD_FAILURE:
      return {
        ...state,
        verifying: false,
        deleteUserError: action.payload,
      };
    default:
      return state;
  }
};

export default deleteUserReducer;
