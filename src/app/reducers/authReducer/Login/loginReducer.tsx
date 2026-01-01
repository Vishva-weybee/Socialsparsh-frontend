import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  data: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const loginDetailsReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case LOGIN_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload.data,
        error: "",
      };
    case LOGIN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        data: {},
      };

    default:
      return state;
  }
};

export { loginDetailsReducer };
