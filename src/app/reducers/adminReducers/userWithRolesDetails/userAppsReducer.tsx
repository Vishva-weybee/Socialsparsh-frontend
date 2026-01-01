import {
  GET_USER_APPS_FAILURE,
  GET_USER_APPS_REQUEST,
  GET_USER_APPS_SUCCESS,
} from "../actionTypes";

const initialState = {
  userAppLoading: false,
  userApps: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const userAppsReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_USER_APPS_REQUEST:
      return {
        ...state,
        userAppLoading: true,
        error: "",
      };
    case GET_USER_APPS_SUCCESS:
      return {
        ...state,
        userAppLoading: false,
        error: "",
        userApps: action.payload,
      };
    case GET_USER_APPS_FAILURE:
      return {
        ...state,
        userAppLoading: false,
        userApps: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { userAppsReducer };
