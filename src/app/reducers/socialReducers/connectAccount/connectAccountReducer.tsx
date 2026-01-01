import {
  GET_CONNECT_ACCOUNT_FAILURE,
  GET_CONNECT_ACCOUNT_REQUEST,
  GET_CONNECT_ACCOUNT_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  accountDetail: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const connectAccountReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_CONNECT_ACCOUNT_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_CONNECT_ACCOUNT_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        accountDetail: action.payload,
      };
    case GET_CONNECT_ACCOUNT_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export { connectAccountReducer };
