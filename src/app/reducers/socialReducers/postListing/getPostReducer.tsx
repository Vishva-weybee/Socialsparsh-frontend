import {
  GET_POST_FAILURE,
  GET_POST_REQUEST,
  GET_POST_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  post: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getPostReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_POST_REQUEST:
      return {
        ...state,
        loading: true,
        post: {},
        error: "",
      };
    case GET_POST_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        post: action.payload,
      };
    case GET_POST_FAILURE:
      return {
        ...state,
        loading: false,
        post: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getPostReducer };
